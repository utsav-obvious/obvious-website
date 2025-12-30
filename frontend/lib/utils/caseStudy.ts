/**
 * Case Study Content Loader
 * 
 * Utilities for loading case study content from markdown and JSON files.
 */

import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getFullVideoCDNUrl } from './videoUrl';

export interface CaseStudyMetadata {
  title: string;
  client: string;
  useCase: string;
  problem: string;
  solution: string;
  format: string;
  platform: string;
  turnaround: string;
  slug: string;
}

export interface VideoVariants {
  "480p"?: string;
  "720p"?: string;
  "1080p"?: string;
}

export interface CasePageVideo {
  videoUrl: string;
  posterUrl: string;
  variants?: VideoVariants;
}

export interface VideoTileData {
  videoUrl: string;
  posterUrl: string;
  title?: string;
}

export interface CaseVideos {
  tiles: VideoTileData[];
  casePageVideo: CasePageVideo;
}

export interface CaseStudy {
  metadata: CaseStudyMetadata;
  content: string;
  videos: CaseVideos;
}

/**
 * Get the content directory path
 */
function getContentDir(): string {
  return path.join(process.cwd(), 'content', 'cases');
}

/**
 * Get all case study slugs
 */
export function getAllCaseSlugs(): string[] {
  const contentDir = getContentDir();
  
  // Check if content directory exists
  if (!fs.existsSync(contentDir)) {
    console.warn('Content directory does not exist:', contentDir);
    return [];
  }
  
  const entries = fs.readdirSync(contentDir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

/**
 * Load a case study by slug
 */
export async function getCaseStudy(slug: string): Promise<CaseStudy | null> {
  try {
    const contentDir = getContentDir();
    const caseDir = path.join(contentDir, slug);
    
    // Check if case directory exists
    if (!fs.existsSync(caseDir)) {
      console.warn('Case study directory does not exist:', caseDir);
      return null;
    }
    
    // Read markdown file
    const markdownPath = path.join(caseDir, 'index.md');
    if (!fs.existsSync(markdownPath)) {
      console.warn('Case study markdown does not exist:', markdownPath);
      return null;
    }
    
    const markdownContent = fs.readFileSync(markdownPath, 'utf-8');
    const { data, content } = matter(markdownContent);
    
    // Read videos JSON
    const videosPath = path.join(caseDir, 'videos.json');
    let videos: CaseVideos = {
      tiles: [],
      casePageVideo: {
        videoUrl: '',
        posterUrl: '',
      },
    };
    
    if (fs.existsSync(videosPath)) {
      const videosContent = fs.readFileSync(videosPath, 'utf-8');
      videos = JSON.parse(videosContent);
      
      // Process casePageVideo URL - convert filename to full CDN URL if needed
      if (videos.casePageVideo?.videoUrl) {
        videos.casePageVideo.videoUrl = getFullVideoCDNUrl(videos.casePageVideo.videoUrl);
      }
      
      // Process variants - convert filenames to full CDN URLs if needed
      if (videos.casePageVideo?.variants) {
        const processedVariants: VideoVariants = {};
        Object.entries(videos.casePageVideo.variants).forEach(([quality, url]) => {
          if (url) {
            processedVariants[quality as keyof VideoVariants] = getFullVideoCDNUrl(url);
          }
        });
        videos.casePageVideo.variants = processedVariants;
      }
    } else {
      console.warn('Case study videos.json does not exist:', videosPath);
    }
    
    return {
      metadata: data as CaseStudyMetadata,
      content,
      videos,
    };
  } catch (error) {
    console.error('Error loading case study:', error);
    return null;
  }
}

/**
 * Check if a case study exists
 */
export function caseStudyExists(slug: string): boolean {
  const contentDir = getContentDir();
  const caseDir = path.join(contentDir, slug);
  const markdownPath = path.join(caseDir, 'index.md');
  
  return fs.existsSync(markdownPath);
}

