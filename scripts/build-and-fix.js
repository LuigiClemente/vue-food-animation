import { execSync } from 'child_process';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🚀 Starting build process...');

// 1. Clean the dist directory
console.log('🧹 Cleaning previous build...');
try {
  execSync('rm -rf dist', { stdio: 'inherit' });
  console.log('✅ Cleaned dist directory');
} catch (error) {
  console.error('❌ Error cleaning dist directory:', error);
  process.exit(1);
}

// 2. Build the application
console.log('🔨 Building application...');
try {
  // First, build the main application
  execSync('vite build', { stdio: 'inherit' });
  
  // Copy the entire public directory to dist
  console.log('📄 Copying public assets...');
  execSync('cp -r public/* dist/', { stdio: 'inherit' });
  
  console.log('✅ Build completed successfully');
} catch (error) {
  console.error('❌ Build failed:', error);
  process.exit(1);
}

// 3. Copy the images to the correct location in the dist directory
console.log('🖼️  Copying images...');
try {
  // Ensure the images directory exists in dist
  execSync('mkdir -p dist/images/food', { stdio: 'inherit' });
  
  // Copy all images from public/images to dist/images
  execSync('cp -r public/images/food/* dist/images/food/', { stdio: 'inherit' });
  
  console.log('✅ Images copied to dist directory');
} catch (error) {
  console.error('❌ Error copying images:', error);
  process.exit(1);
}

// 4. Fix image paths in the built files
console.log('🔧 Fixing image paths...');
const fixImagePathsScript = join(__dirname, 'fix-image-paths.js');
try {
  execSync(`node ${fixImagePathsScript}`, { stdio: 'inherit' });
  console.log('✅ Image paths fixed');
} catch (error) {
  console.error('❌ Error fixing image paths:', error);
  process.exit(1);
}

console.log('\n🎉 Build and image path fixing completed successfully!');
console.log('You can now deploy the contents of the dist directory to Cloudflare Pages.');
console.log('To deploy, run: npx wrangler pages deploy dist');
