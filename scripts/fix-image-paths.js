import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Paths to the built files that might contain image references
const filesToUpdate = [
  join(__dirname, '../dist/index.html'),
  join(__dirname, '../dist/animation.html'),
  join(__dirname, '../dist/assets/*.js'),
  join(__dirname, '../dist/foodGallery/FoodGallery_files/appAnime.js')
];

// Function to update image paths in a file
function updateFile(filePath) {
  try {
    let content = readFileSync(filePath, 'utf8');
    let updated = false;
    
    // Replace image paths to be relative to the root
    const imageReplacements = [
      // Replace any absolute paths that might be incorrect
      { 
        search: /"\/images\//g, 
        replace: '"images/' 
      },
      // Replace any paths that might be missing the leading slash
      { 
        search: /(["'])(?!https?:\/\/)(?!data:)([^"']*\.(?:png|jpg|jpeg|gif|webp|svg)(?:\?[^"']*)?)(["'])/gi, 
        replace: (match, p1, p2, p3) => {
          if (!p2.startsWith('http') && !p2.startsWith('data:') && !p2.startsWith('/')) {
            updated = true;
            return `${p1}/${p2}${p3}`;
          }
          return match;
        }
      }
    ];

    // Apply all replacements
    for (const { search, replace } of imageReplacements) {
      const newContent = content.replace(search, replace);
      if (newContent !== content) {
        updated = true;
        content = newContent;
      }
    }

    // Write back if changes were made
    if (updated) {
      writeFileSync(filePath, content, 'utf8');
      console.log(`✅ Updated image paths in ${filePath}`);
    } else {
      console.log(`ℹ️  No image paths needed updating in ${filePath}`);
    }
  } catch (error) {
    console.error(`❌ Error processing ${filePath}:`, error.message);
  }
}

// Process all files
console.log('Updating image paths for production...');
filesToUpdate.forEach(filePath => {
  updateFile(filePath);
});

console.log('\n✅ Image path updates complete!');
console.log('You can now rebuild and redeploy your application.');
