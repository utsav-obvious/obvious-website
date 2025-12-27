/**
 * Script to copy optimized videos to public folder for local testing
 * Run: node scripts/copy-videos.js
 */

const fs = require("fs");
const path = require("path");

const optimizedDir = path.join(__dirname, "../../optimized");
const publicVideosDir = path.join(__dirname, "../public/videos");
const publicPostersDir = path.join(__dirname, "../public/posters");

// Create directories if they don't exist
if (!fs.existsSync(publicVideosDir)) {
  fs.mkdirSync(publicVideosDir, { recursive: true });
}
if (!fs.existsSync(publicPostersDir)) {
  fs.mkdirSync(publicPostersDir, { recursive: true });
}

function copyFiles(sourceDir, targetDir, extension) {
  const files = fs.readdirSync(sourceDir);

  files.forEach((file) => {
    const sourcePath = path.join(sourceDir, file);
    const stat = fs.statSync(sourcePath);

    if (stat.isDirectory()) {
      // Recursively copy from subdirectories
      copyFiles(sourcePath, targetDir, extension);
    } else if (file.endsWith(extension)) {
      // Copy file to target directory
      const targetPath = path.join(targetDir, file);
      fs.copyFileSync(sourcePath, targetPath);
      console.log(`Copied: ${file}`);
    }
  });
}

console.log("Copying videos...");
copyFiles(optimizedDir, publicVideosDir, ".mp4");

console.log("Copying posters...");
copyFiles(optimizedDir, publicPostersDir, ".webp");

console.log("Done! Videos and posters copied to public folder.");

