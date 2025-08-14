import { existsSync, mkdirSync, createWriteStream, unlink } from 'fs';
import { get } from 'https';
import { fileURLToPath } from 'url';
import { dirname, join, basename } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Array of unique Cloudinary image URLs found in the project
const cloudinaryImages = [
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953398/about-us/foods-2/ham.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1716066209/about-us/foods-2/plate-mid_ut7say.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715952920/about-us/foods-2/bread.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953394/about-us/foods-2/broccoli.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1716066186/about-us/foods-2/onion_wr05v7.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953395/about-us/foods-2/lobster.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953405/about-us/foods-2/tomato.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953391/about-us/foods-2/chicken.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953391/about-us/foods-2/brussel_sprouts.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953397/about-us/foods-2/lamb.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715952894/about-us/foods-2/asparagus.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953402/about-us/foods-2/sushi.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953395/about-us/foods-2/oyster.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953406/about-us/foods-2/shrimp-2.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953404/about-us/foods-2/potato.webp',
  'https://res.cloudinary.com/dizm8txou/image/upload/f_auto/q_auto/v1715953402/about-us/foods-2/egg.webp'
];

// Create images directory if it doesn't exist
const imagesDir = join(__dirname, '../public/images/food');
if (!existsSync(imagesDir)) {
  mkdirSync(imagesDir, { recursive: true });
}

// Function to download a file
function downloadFile(url, filepath) {
  return new Promise((resolve, reject) => {
    const file = createWriteStream(filepath);
    get(url, response => {
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', error => {
      unlink(filepath, () => {}); // Delete the file if there's an error
      reject(error);
    });
  });
}

// Download all images
async function downloadAllImages() {
  console.log('Starting to download images...');
  
  for (const imageUrl of cloudinaryImages) {
    const filename = basename(imageUrl);
    const filepath = join(imagesDir, filename);
    
    try {
      console.log(`Downloading ${filename}...`);
      await downloadFile(imageUrl, filepath);
      console.log(`✅ Downloaded ${filename}`);
    } catch (error) {
      console.error(`❌ Error downloading ${filename}:`, error.message);
    }
  }
  
  console.log('\nAll downloads completed!');
  console.log(`Images saved to: ${imagesDir}`);
}

// Run the download process
downloadAllImages().catch(console.error);
