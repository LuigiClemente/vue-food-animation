import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to the appAnime.js file
const appAnimePath = join(__dirname, '../public/foodGallery/FoodGallery_files/appAnime.js');

// Read the file content
let content = readFileSync(appAnimePath, 'utf8');

// Create a mapping of Cloudinary URLs to local paths
const imageMappings = [
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953398/about-us/foods-2/ham.webp',
    localPath: '/images/food/ham.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1716066209/about-us/foods-2/plate-mid_ut7say.webp',
    localPath: '/images/food/plate-mid_ut7say.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715952920/about-us/foods-2/bread.webp',
    localPath: '/images/food/bread.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953394/about-us/foods-2/broccoli.webp',
    localPath: '/images/food/broccoli.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1716066186/about-us/foods-2/onion_wr05v7.webp',
    localPath: '/images/food/onion_wr05v7.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953395/about-us/foods-2/lobster.webp',
    localPath: '/images/food/lobster.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953405/about-us/foods-2/tomato.webp',
    localPath: '/images/food/tomato.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953391/about-us/foods-2/chicken.webp',
    localPath: '/images/food/chicken.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953391/about-us/foods-2/brussel_sprouts.webp',
    localPath: '/images/food/brussel_sprouts.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953397/about-us/foods-2/lamb.webp',
    localPath: '/images/food/lamb.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715952894/about-us/foods-2/asparagus.webp',
    localPath: '/images/food/asparagus.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953402/about-us/foods-2/sushi.webp',
    localPath: '/images/food/sushi.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953395/about-us/foods-2/oyster.webp',
    localPath: '/images/food/oyster.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953406/about-us/foods-2/shrimp-2.webp',
    localPath: '/images/food/shrimp-2.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953404/about-us/foods-2/potato.webp',
    localPath: '/images/food/potato.webp'
  },
  {
    cloudinaryUrl: 'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953402/about-us/foods-2/egg.webp',
    localPath: '/images/food/egg.webp'
  }
];

// Replace all Cloudinary URLs with local paths
let updatedContent = content;
let replacementsMade = 0;

imageMappings.forEach(({ cloudinaryUrl, localPath }) => {
  const escapedUrl = cloudinaryUrl.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(escapedUrl, 'g');
  const matches = updatedContent.match(regex) || [];
  
  if (matches.length > 0) {
    updatedContent = updatedContent.replace(regex, localPath);
    replacementsMade += matches.length;
    console.log(`✅ Replaced ${matches.length} occurrences of ${localPath}`);
  }
});

// Write the updated content back to the file
writeFileSync(appAnimePath, updatedContent, 'utf8');

console.log(`\n✅ Updated ${replacementsMade} image references in total.`);
console.log('✅ All Cloudinary URLs have been replaced with local paths.');
