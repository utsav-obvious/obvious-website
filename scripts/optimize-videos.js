#!/usr/bin/env node

/**
 * Video Optimization Script
 * Optimizes videos for Obvious AI website according to technical specifications
 * 
 * Usage:
 *   node scripts/optimize-videos.js <input-folder> [options]
 * 
 * Options:
 *   --output <folder>     Output folder (default: ./optimized)
 *   --type <type>         Video type: 'tile' or 'case' (default: 'tile')
 *   --duration <seconds>  Duration for tile previews (default: 5)
 *   --quality <level>     Quality preset: 'low', 'medium', 'high' (default: 'medium')
 */

const fs = require('fs').promises;
const path = require('path');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

// Video specifications from technical doc
const SPECS = {
  tile: {
    resolution: '1280:720',
    bitrate: '1.5M',
    maxrate: '2M',
    bufsize: '4M',
    crf: 23,
    targetSize: 2 * 1024 * 1024, // 2MB
  },
  case: {
    variants: {
      '480p': { resolution: '854:480', bitrate: '800k', crf: 23 },
      '720p': { resolution: '1280:720', bitrate: '1.5M', crf: 23 },
      '1080p': { resolution: '1920:1080', bitrate: '3M', crf: 23 },
    },
  },
};

// Supported video formats
const VIDEO_EXTENSIONS = ['.mp4', '.mov', '.avi', '.mkv', '.webm', '.m4v'];

/**
 * Check if FFmpeg is installed
 */
async function checkFFmpeg() {
  try {
    await execAsync('ffmpeg -version');
    return true;
  } catch (error) {
    console.error('❌ FFmpeg is not installed or not in PATH');
    console.error('   Please install FFmpeg: https://ffmpeg.org/download.html');
    process.exit(1);
  }
}

/**
 * Get all video files in a directory
 */
async function getVideoFiles(dir) {
  const files = await fs.readdir(dir, { withFileTypes: true });
  const videoFiles = [];

  for (const file of files) {
    const fullPath = path.join(dir, file.name);
    const ext = path.extname(file.name).toLowerCase();

    if (file.isFile() && VIDEO_EXTENSIONS.includes(ext)) {
      videoFiles.push(fullPath);
    } else if (file.isDirectory()) {
      // Recursively search subdirectories
      const subFiles = await getVideoFiles(fullPath);
      videoFiles.push(...subFiles);
    }
  }

  return videoFiles;
}

/**
 * Get video duration using FFprobe
 */
async function getVideoDuration(videoPath) {
  try {
    const { stdout } = await execAsync(
      `ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 "${videoPath}"`
    );
    return parseFloat(stdout.trim());
  } catch (error) {
    console.warn(`⚠️  Could not get duration for ${path.basename(videoPath)}`);
    return null;
  }
}

/**
 * Optimize video for tile preview
 */
async function optimizeTilePreview(inputPath, outputPath, posterPath, duration = 5, preserveAspectRatio = true) {
  const spec = SPECS.tile;
  const inputDuration = await getVideoDuration(inputPath);
  const clipDuration = inputDuration && inputDuration < duration ? inputDuration : duration;

  // Optimize video - preserve aspect ratio or force 16:9 with padding
  let videoFilter;
  if (preserveAspectRatio) {
    // Preserve original aspect ratio, scale to fit max dimensions
    // Use -2 to ensure even dimensions (required for H.264)
    // Scale to fit max width, auto-calculate even height
    videoFilter = `scale='min(1280,iw)':-2:force_original_aspect_ratio=decrease`;
  } else {
    // Force 16:9 with black padding (dimensions already even: 1280x720)
    videoFilter = `scale=${spec.resolution}:force_original_aspect_ratio=decrease,pad=${spec.resolution}:(ow-iw)/2:(oh-ih)/2:black`;
  }

  const videoCommand = `ffmpeg -i "${inputPath}" \
    -vf "${videoFilter}" \
    -c:v libx264 \
    -preset slow \
    -crf ${spec.crf} \
    -b:v ${spec.bitrate} \
    -maxrate ${spec.maxrate} \
    -bufsize ${spec.bufsize} \
    -an \
    -t ${clipDuration} \
    -movflags +faststart \
    -y \
    "${outputPath}"`;

  // Generate poster image - preserve aspect ratio
  // Use -2 to ensure even dimensions
  const posterCommand = `ffmpeg -i "${inputPath}" \
    -vf "scale='min(1280,iw)':-2:force_original_aspect_ratio=decrease" \
    -frames:v 1 \
    -q:v 2 \
    -y \
    "${posterPath}"`;

  try {
    console.log(`  📹 Optimizing video...`);
    await execAsync(videoCommand);
    
    console.log(`  🖼️  Generating poster...`);
    await execAsync(posterCommand);

    // Check file size
    const stats = await fs.stat(outputPath);
    const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
    
    if (stats.size > spec.targetSize) {
      console.warn(`  ⚠️  Warning: File size is ${sizeMB}MB (target: < 2MB)`);
    } else {
      console.log(`  ✅ Video optimized: ${sizeMB}MB`);
    }

    return { success: true, size: stats.size, duration: clipDuration };
  } catch (error) {
    console.error(`  ❌ Error optimizing video: ${error.message}`);
    return { success: false, error: error.message };
  }
}

/**
 * Optimize video for case page (multiple quality variants)
 */
async function optimizeCasePage(inputPath, outputDir, baseName) {
  const results = {};
  const spec = SPECS.case;

  // Generate poster from original - preserve aspect ratio
  // Use -2 to ensure even dimensions
  const posterPath = path.join(outputDir, `${baseName}-poster.webp`);
  const posterCommand = `ffmpeg -i "${inputPath}" \
    -vf "scale='min(1280,iw)':-2:force_original_aspect_ratio=decrease" \
    -frames:v 1 \
    -q:v 2 \
    -y \
    "${posterPath}"`;

  try {
    console.log(`  🖼️  Generating poster...`);
    await execAsync(posterCommand);
    results.poster = posterPath;
  } catch (error) {
    console.error(`  ❌ Error generating poster: ${error.message}`);
  }

  // Generate quality variants - preserve aspect ratio
  for (const [quality, qualitySpec] of Object.entries(spec.variants)) {
    const outputPath = path.join(outputDir, `${baseName}-${quality}.mp4`);
    // Extract width and height from resolution string (e.g., "1280:720")
    const [maxWidth, maxHeight] = qualitySpec.resolution.split(':');
    // Preserve aspect ratio, scale to fit max dimensions
    // Use -2 to ensure even dimensions (required for H.264)
    const command = `ffmpeg -i "${inputPath}" \
      -vf "scale='min(${maxWidth},iw)':-2:force_original_aspect_ratio=decrease" \
      -c:v libx264 \
      -preset slow \
      -crf ${qualitySpec.crf} \
      -b:v ${qualitySpec.bitrate} \
      -movflags +faststart \
      -y \
      "${outputPath}"`;

    try {
      console.log(`  📹 Creating ${quality} variant...`);
      await execAsync(command);
      
      const stats = await fs.stat(outputPath);
      const sizeMB = (stats.size / (1024 * 1024)).toFixed(2);
      console.log(`  ✅ ${quality}: ${sizeMB}MB`);
      
      results[quality] = { path: outputPath, size: stats.size };
    } catch (error) {
      console.error(`  ❌ Error creating ${quality} variant: ${error.message}`);
      results[quality] = { error: error.message };
    }
  }

  return results;
}

/**
 * Process a single video file
 */
async function processVideo(inputPath, outputDir, options) {
  const fileName = path.basename(inputPath, path.extname(inputPath));
  const relativePath = path.relative(options.inputDir, inputPath);
  const relativeDir = path.dirname(relativePath);
  
  // Create output subdirectory if needed
  const finalOutputDir = relativeDir !== '.' 
    ? path.join(outputDir, relativeDir)
    : outputDir;
  
  await fs.mkdir(finalOutputDir, { recursive: true });

  console.log(`\n📼 Processing: ${path.basename(inputPath)}`);

  if (options.type === 'tile') {
    const outputPath = path.join(finalOutputDir, `${fileName}-tile.mp4`);
    const posterPath = path.join(finalOutputDir, `${fileName}-poster.webp`);
    
    // Preserve aspect ratio by default (can be overridden with --force-16-9 flag)
    const preserveAspectRatio = options.preserveAspectRatio !== false;
    
    const result = await optimizeTilePreview(
      inputPath,
      outputPath,
      posterPath,
      options.duration,
      preserveAspectRatio
    );
    
    return {
      input: inputPath,
      output: outputPath,
      poster: posterPath,
      ...result,
    };
  } else {
    const result = await optimizeCasePage(inputPath, finalOutputDir, fileName);
    return {
      input: inputPath,
      outputDir: finalOutputDir,
      ...result,
    };
  }
}

/**
 * Main function
 */
async function main() {
  // Parse arguments
  const args = process.argv.slice(2);
  const inputDir = args[0];
  
  if (!inputDir) {
    console.error('❌ Error: Input folder is required');
    console.error('\nUsage: node scripts/optimize-videos.js <input-folder> [options]');
    console.error('\nOptions:');
    console.error('  --output <folder>     Output folder (default: ./optimized)');
    console.error('  --type <type>         Video type: "tile" or "case" (default: "tile")');
    console.error('  --duration <seconds>  Duration for tile previews (default: 5)');
    console.error('  --force-16-9          Force 16:9 aspect ratio with padding (default: preserve original ratio)');
    process.exit(1);
  }

  // Parse options
  const options = {
    inputDir: path.resolve(inputDir),
    outputDir: './optimized',
    type: 'tile',
    duration: 5,
    preserveAspectRatio: true, // Default: preserve aspect ratio
  };

  for (let i = 1; i < args.length; i++) {
    if (args[i] === '--output' && args[i + 1]) {
      options.outputDir = args[i + 1];
      i++;
    } else if (args[i] === '--type' && args[i + 1]) {
      options.type = args[i + 1];
      i++;
    } else if (args[i] === '--duration' && args[i + 1]) {
      options.duration = parseInt(args[i + 1], 10);
      i++;
    } else if (args[i] === '--force-16-9') {
      options.preserveAspectRatio = false; // Force 16:9 with padding
    }
  }

  // Resolve output directory
  options.outputDir = path.resolve(options.outputDir);

  // Validate input directory
  try {
    await fs.access(options.inputDir);
  } catch (error) {
    console.error(`❌ Error: Input folder does not exist: ${options.inputDir}`);
    process.exit(1);
  }

  // Check FFmpeg
  await checkFFmpeg();

  // Create output directory
  await fs.mkdir(options.outputDir, { recursive: true });

  console.log('🚀 Video Optimization Script');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`📁 Input:  ${options.inputDir}`);
  console.log(`📁 Output: ${options.outputDir}`);
  console.log(`🎬 Type:   ${options.type}`);
  if (options.type === 'tile') {
    console.log(`⏱️  Duration: ${options.duration}s`);
    console.log(`📐 Aspect Ratio: ${options.preserveAspectRatio ? 'Preserve original' : 'Force 16:9 with padding'}`);
  }
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

  // Get all video files
  console.log('🔍 Scanning for video files...');
  const videoFiles = await getVideoFiles(options.inputDir);
  
  if (videoFiles.length === 0) {
    console.log('❌ No video files found in the input folder');
    process.exit(1);
  }

  console.log(`✅ Found ${videoFiles.length} video file(s)\n`);

  // Process each video
  const results = [];
  let successCount = 0;
  let failCount = 0;

  for (const videoFile of videoFiles) {
    try {
      const result = await processVideo(videoFile, options.outputDir, options);
      results.push(result);
      
      if (result.success !== false) {
        successCount++;
      } else {
        failCount++;
      }
    } catch (error) {
      console.error(`❌ Error processing ${path.basename(videoFile)}: ${error.message}`);
      failCount++;
    }
  }

  // Summary
  console.log('\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log('📊 Summary');
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
  console.log(`✅ Successful: ${successCount}`);
  console.log(`❌ Failed: ${failCount}`);
  console.log(`📁 Output folder: ${options.outputDir}`);
  console.log('\n✨ Done! Optimized videos are ready for upload.\n');
}

// Run script
main().catch((error) => {
  console.error('❌ Fatal error:', error);
  process.exit(1);
});

