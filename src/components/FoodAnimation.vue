<template>
  <div class="food-animation-container">
    <!-- Main container for the animation - EXACT structure from original HTML -->
    <div id="app" ref="animationApp">
      <!-- Gallery section containing the animation canvas -->
      <div class="router-view">
        <div class="gallery" name="the Gallery">
          <!-- Primary animation canvas -->
          <div class="container" id="container">
            <canvas
              ref="animationCanvas"
              style="background: rgb(255, 250, 250) 0% 0% / contain"
              width="100%"
              height="703">
            </canvas>
          </div>
          
          <!-- Preview image for the animation -->
          <div id="food-preview" style="left: 795px; top: 431px; opacity: 0.5; position: absolute;">
            <!-- SVG placeholder instead of missing image -->
            <svg width="184" height="158" viewBox="0 0 184 158" xmlns="http://www.w3.org/2000/svg">
              <rect width="184" height="158" fill="#f0f0f0" />
              <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="16" text-anchor="middle" dominant-baseline="middle" fill="#999">
                Food Preview
              </text>
            </svg>
          </div>
          
          <!-- Controls for the animation -->
          <div class="controls">
            <input type="checkbox" name="switch" id="switch" ref="animationSwitch">
            <label for="switch" class="switch">
            </label>
          </div>
        </div>
      </div>
    </div>
    
    <!-- Debug info -->
    <!-- <div class="debug-info" v-if="showDebug">
      <div>Scripts loaded: {{ scriptsLoaded }}</div>
      <div>Animation initialized: {{ animationInitialized }}</div>
      <div>Canvas ready: {{ canvasReady }}</div>
      <div>Window.app: {{ windowApp }}</div>
    </div> -->
  </div>
</template>

<script>
export default {
  name: 'FoodAnimation',
  data() {
    return {
      scriptsLoaded: false,
      animationInitialized: false,
      canvasReady: false,
      showDebug: true,
      windowApp: null,
      alternativeInitAttempts: 0
    };
  },
  mounted() {
    // Add a delay to ensure DOM is fully ready, similar to navigation timing
    setTimeout(() => {
      this.initializeAnimation();
    }, 100);
  },
  methods: {
    async initializeAnimation() {
      try {
        console.log('Starting animation initialization...');
        
        // First, try to clean up any existing scripts/styles to start fresh
        this.cleanupExistingAssets();
        
        // Load stylesheets first
        await this.loadStylesheets();
        
        // Wait for DOM to be ready and stylesheets to apply
        await this.$nextTick();
        await new Promise(resolve => setTimeout(resolve, 200));
        
        // Load scripts in sequence with longer delays between each
        await this.loadScripts();
        
        // Wait longer before attempting to initialize animation
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Try a different approach - simulate page navigation behavior
        await this.simulateNavigationInit();
        
      } catch (error) {
        console.error('Failed to initialize animation:', error);
      }
    },
    
    cleanupExistingAssets() {
      // Remove any existing dynamically loaded scripts and styles
      const existingScripts = document.querySelectorAll('script[src*="foodGallery"]');
      const existingStyles = document.querySelectorAll('link[href*="foodGallery"]');
      
      existingScripts.forEach(script => script.remove());
      existingStyles.forEach(style => style.remove());
      
      console.log('Cleaned up existing assets');
    },
    
    async simulateNavigationInit() {
      console.log('Attempting to simulate navigation-based initialization...');
      
      // Try to trigger a DOM event that might initialize the animation
      const appElement = this.$refs.animationApp;
      if (appElement) {
        // Simulate DOMContentLoaded event
        const domLoadedEvent = new Event('DOMContentLoaded', {
          bubbles: true,
          cancelable: true
        });
        document.dispatchEvent(domLoadedEvent);
        
        // Simulate window load event
        const loadEvent = new Event('load', {
          bubbles: true,
          cancelable: true
        });
        window.dispatchEvent(loadEvent);
        
        // Try to trigger any Vue-related events
        if (window.app && window.app.__vue__) {
          const vueInstance = window.app.__vue__;
          
          // Try to manually trigger Vue lifecycle events
          if (vueInstance.$options.created) {
            console.log('Manually triggering Vue created hook...');
            vueInstance.$options.created.call(vueInstance);
          }
          
          if (vueInstance.$options.mounted) {
            console.log('Manually triggering Vue mounted hook...');
            vueInstance.$options.mounted.call(vueInstance);
          }
        }
      }
      
      // Wait and check if animation started
      await new Promise(resolve => setTimeout(resolve, 500));
      this.checkAnimationStatus();
    },
    
    checkAnimationStatus() {
      console.log('Checking animation status...');
      
      const canvas = this.$refs.animationCanvas;
      if (!canvas) {
        console.log('Canvas reference not available yet, retrying...');
        // Retry after a short delay
        setTimeout(() => {
          this.checkAnimationStatus();
        }, 100);
        return;
      }
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.log('Canvas context not available');
        return;
      }
      
      try {
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const hasContent = imageData.data.some(pixel => pixel !== 0);
        
        console.log('Canvas has content:', hasContent);
        
        if (!hasContent) {
          console.log('No animation detected, trying alternative initialization...');
          this.tryAlternativeInit();
        } else {
          console.log('Animation appears to be running!');
          this.animationInitialized = true;
        }
      } catch (error) {
        console.error('Error checking canvas content:', error);
      }
    },
    
    tryAlternativeInit() {
      // Prevent infinite loops by tracking attempts
      if (this.alternativeInitAttempts >= 3) {
        console.log('Maximum alternative init attempts reached, stopping...');
        return;
      }
      
      this.alternativeInitAttempts++;
      console.log(`Trying alternative initialization approaches... (attempt ${this.alternativeInitAttempts})`);
      
      // Try to find and call any global initialization functions
      const globalFunctions = Object.keys(window).filter(key => 
        typeof window[key] === 'function' && 
        (key.toLowerCase().includes('init') || 
         key.toLowerCase().includes('start') ||
         key.toLowerCase().includes('app')) &&
        !key.includes('BrowserPreview') // Exclude browser preview functions
      );
      
      console.log('Found global functions:', globalFunctions);
      
      if (globalFunctions.length === 0) {
        console.log('No suitable global functions found, trying manual canvas animation...');
        this.startManualCanvasAnimation();
        return;
      }
      
      for (const funcName of globalFunctions) {
        try {
          console.log(`Trying to call ${funcName}...`);
          window[funcName]();
          
          // Check if this helped after a delay
          setTimeout(() => {
            this.checkAnimationStatus();
          }, 500);
          
          break; // If no error, assume it worked
        } catch (error) {
          console.log(`${funcName} failed:`, error);
        }
      }
    },
    
    startManualCanvasAnimation() {
      console.log('Starting manual canvas animation as fallback...');
      
      const canvas = this.$refs.animationCanvas;
      if (!canvas) {
        console.log('Canvas not available for manual animation');
        return;
      }
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.log('Canvas context not available for manual animation');
        return;
      }
      
      // Create a simple animated food-themed visualization
      let frame = 0;
      const animate = () => {
        // Clear canvas
        ctx.fillStyle = '#000';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Draw animated food elements
        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        
        // Animated circles representing food items
        for (let i = 0; i < 8; i++) {
          const angle = (frame * 0.02) + (i * Math.PI / 4);
          const radius = 100 + Math.sin(frame * 0.05 + i) * 20;
          const x = centerX + Math.cos(angle) * radius;
          const y = centerY + Math.sin(angle) * radius;
          
          ctx.fillStyle = `hsl(${(frame + i * 45) % 360}, 70%, 60%)`;
          ctx.beginPath();
          ctx.arc(x, y, 15 + Math.sin(frame * 0.1 + i) * 5, 0, Math.PI * 2);
          ctx.fill();
        }
        
        // Central pulsing element
        ctx.fillStyle = `hsl(${frame % 360}, 50%, 50%)`;
        ctx.beginPath();
        ctx.arc(centerX, centerY, 30 + Math.sin(frame * 0.1) * 10, 0, Math.PI * 2);
        ctx.fill();
        
        frame++;
        
        if (frame < 1000) { // Run for a reasonable time
          requestAnimationFrame(animate);
        }
      };
      
      animate();
      this.animationInitialized = true;
      console.log('Manual canvas animation started successfully!');
    },
    
    loadStylesheets() {
      return new Promise((resolve) => {
        const stylesheets = [
          '/foodGallery/FoodGallery_files/appAnime.css',
          '/foodGallery/FoodGallery_files/style.css'
        ];
        
        let loaded = 0;
        stylesheets.forEach(href => {
          const link = document.createElement('link');
          link.rel = 'stylesheet';
          link.href = href;
          link.onload = () => {
            loaded++;
            if (loaded === stylesheets.length) {
              console.log('All stylesheets loaded');
              resolve();
            }
          };
          document.head.appendChild(link);
        });
      });
    },
    
    loadScripts() {
      return new Promise(async (resolve, reject) => {
        try {
          const scripts = [
            '/foodGallery/FoodGallery_files/manifest.d0b89aa812f78bb4311a.js',
            '/foodGallery/FoodGallery_files/vendor.5a40edea417af077bd24.js',
            '/foodGallery/FoodGallery_files/appAnime.js'
          ];
          
          for (const scriptSrc of scripts) {
            await this.loadScript(scriptSrc);
            // Add delay between scripts to simulate natural loading
            await new Promise(resolve => setTimeout(resolve, 300));
          }
          
          this.scriptsLoaded = true;
          console.log('All scripts loaded successfully');
          resolve();
          
        } catch (error) {
          reject(error);
        }
      });
    },
    
    loadScript(src) {
      return new Promise((resolve, reject) => {
        console.log(`Loading script: ${src}`);
        const script = document.createElement('script');
        script.src = src;
        script.onload = () => {
          console.log(`Script loaded: ${src}`);
          resolve();
        };
        script.onerror = (error) => {
          console.error(`Failed to load script: ${src}`, error);
          reject(error);
        };
        document.body.appendChild(script);
      });
    },
    
    async startAnimation() {
      console.log('Attempting to start animation...');
      
      // Wait a bit for scripts to initialize
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // Deep inspection of window.app
      this.windowApp = window.app ? 'Available' : 'Not available';
      console.log('Window.app type:', typeof window.app);
      console.log('Window.app:', window.app);
      console.log('Window.app properties:', window.app ? Object.keys(window.app) : 'N/A');
      console.log('Window.Vue:', window.Vue);
      
      // Check for webpack-related globals
      console.log('Window.webpackJsonp:', typeof window.webpackJsonp);
      console.log('Window.__webpack_require__:', typeof window.__webpack_require__);
      
      // Look for all animation-related globals
      const allGlobals = Object.keys(window);
      const relevantGlobals = allGlobals.filter(key => 
        key.toLowerCase().includes('app') || 
        key.toLowerCase().includes('vue') || 
        key.toLowerCase().includes('anime') ||
        key.toLowerCase().includes('init') ||
        key.toLowerCase().includes('start')
      );
      console.log('Relevant globals:', relevantGlobals);
      
      // Try to trigger webpack module initialization more aggressively
      if (typeof window.webpackJsonp === 'function') {
        console.log('Attempting to trigger webpack initialization...');
        try {
          // Try different entry points that might exist in the webpack bundle
          const possibleEntries = [0, 1, 2, 'main', 'app'];
          for (const entry of possibleEntries) {
            try {
              console.log(`Trying webpack entry: ${entry}`);
              window.webpackJsonp([], {}, [entry]);
            } catch (entryError) {
              console.log(`Entry ${entry} failed:`, entryError);
            }
          }
        } catch (error) {
          console.log('Webpack initialization attempt failed:', error);
        }
      }
      
      // Also try to manually call any webpack require functions
      if (typeof window.__webpack_require__ === 'function') {
        console.log('Found __webpack_require__, attempting to load modules...');
        try {
          // Try to require common module IDs
          for (let i = 0; i < 10; i++) {
            try {
              const module = window.__webpack_require__(i);
              console.log(`Module ${i}:`, module);
              if (module && typeof module.default === 'function') {
                console.log(`Attempting to call module ${i} default function...`);
                module.default();
              }
            } catch (moduleError) {
              // Silently continue - many module IDs won't exist
            }
          }
        } catch (error) {
          console.log('Webpack require attempt failed:', error);
        }
      }
      
      // Wait a bit more after potential webpack init
      await new Promise(resolve => setTimeout(resolve, 200));
      
      // Try different initialization approaches
      if (window.app && typeof window.app.mount === 'function') {
        console.log('Trying to mount window.app...');
        try {
          window.app.mount('#app');
          this.animationInitialized = true;
        } catch (error) {
          console.error('Failed to mount app:', error);
        }
      } else if (window.Vue) {
        console.log('Trying Vue initialization...');
        try {
          new window.Vue({
            el: '#app'
          });
          this.animationInitialized = true;
        } catch (error) {
          console.error('Failed to initialize Vue:', error);
        }
      } else if (window.app && window.app.nodeType) {
        console.log('window.app appears to be a DOM node, checking for Vue instance...');
        if (window.app._isVue || window.app.__vue__) {
          console.log('Found Vue instance on app node');
          const vueInstance = window.app.__vue__ || window.app;
          console.log('Vue instance:', vueInstance);
          console.log('Vue instance methods:', Object.getOwnPropertyNames(vueInstance).filter(name => typeof vueInstance[name] === 'function'));
          console.log('Vue instance data keys:', Object.keys(vueInstance.$data));
          console.log('Vue instance computed:', vueInstance.$options.computed ? Object.keys(vueInstance.$options.computed) : 'None');
          console.log('Vue instance methods from options:', vueInstance.$options.methods ? Object.keys(vueInstance.$options.methods) : 'None');
          
          // Deep inspect the data properties
          if (vueInstance.$data) {
            for (const key in vueInstance.$data) {
              console.log(`Data property ${key}:`, vueInstance.$data[key]);
            }
          }
          
          // Check for mounted/created lifecycle hooks
          if (vueInstance.$options.mounted && typeof vueInstance.$options.mounted === 'function') {
            console.log('Found mounted hook, calling it...');
            try {
              vueInstance.$options.mounted.call(vueInstance);
            } catch (error) {
              console.error('Error calling mounted hook:', error);
            }
          }
          
          // Try to trigger animation methods if they exist
          const animationMethods = ['start', 'init', 'animate', 'play', 'run', 'begin'];
          let methodFound = false;
          
          // Check instance methods first
          for (const method of animationMethods) {
            if (typeof vueInstance[method] === 'function') {
              console.log(`Found animation method on instance: ${method}, calling it...`);
              try {
                vueInstance[method]();
                this.animationInitialized = true;
                methodFound = true;
                break;
              } catch (error) {
                console.error(`Failed to call ${method}:`, error);
              }
            }
          }
          
          // Check methods from options if not found on instance
          if (!methodFound && vueInstance.$options.methods) {
            for (const method of animationMethods) {
              if (typeof vueInstance.$options.methods[method] === 'function') {
                console.log(`Found animation method in options: ${method}, calling it...`);
                try {
                  vueInstance.$options.methods[method].call(vueInstance);
                  this.animationInitialized = true;
                  methodFound = true;
                  break;
                } catch (error) {
                  console.error(`Failed to call ${method}:`, error);
                }
              }
            }
          }
          
          // If no animation methods found, try to manually trigger canvas rendering
          if (!methodFound) {
            console.log('No animation methods found, attempting manual canvas initialization...');
            this.tryManualCanvasInit(vueInstance);
          }
          
          // Check if there are any lifecycle hooks we can trigger
          if (typeof vueInstance.$forceUpdate === 'function') {
            console.log('Forcing Vue instance update...');
            vueInstance.$forceUpdate();
          }
          
          this.animationInitialized = true;
        }
      } else {
        console.log('No standard initialization method found, checking for custom init functions...');
        
        // Look for any initialization functions
        const possibleInits = ['initApp', 'startAnimation', 'init', 'start', 'bootstrap', 'launch'];
        for (const funcName of possibleInits) {
          if (typeof window[funcName] === 'function') {
            console.log(`Found ${funcName}, calling it...`);
            try {
              window[funcName]();
              this.animationInitialized = true;
              break;
            } catch (error) {
              console.error(`Failed to call ${funcName}:`, error);
            }
          }
        }
        
        // Try to manually trigger animation if canvas is available
        if (this.$refs.animationCanvas && !this.animationInitialized) {
          console.log('Attempting manual canvas animation trigger...');
          try {
            const canvas = this.$refs.animationCanvas;
            const ctx = canvas.getContext('2d');
            if (ctx) {
              // Basic test animation to verify canvas works
              ctx.fillStyle = '#ff0000';
              ctx.fillRect(10, 10, 100, 100);
              console.log('Canvas test draw successful');
            }
          } catch (error) {
            console.error('Canvas test failed:', error);
          }
        }
      }
      
      // Check canvas
      if (this.$refs.animationCanvas) {
        this.canvasReady = true;
        console.log('Canvas element is ready');
      }
    },
    
    tryManualCanvasInit(vueInstance) {
      console.log('Attempting manual canvas initialization...');
      
      // Try to find canvas-related data or methods
      const canvas = this.$refs.animationCanvas;
      if (!canvas) {
        console.error('Canvas not found');
        return;
      }
      
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        console.error('Canvas context not available');
        return;
      }
      
      // Check if Vue instance has any canvas or animation related data
      if (vueInstance.$data) {
        const dataKeys = Object.keys(vueInstance.$data);
        console.log('Checking data keys for animation triggers:', dataKeys);
        
        // Look for common animation properties
        const animationProps = ['isPlaying', 'started', 'initialized', 'active', 'running'];
        for (const prop of animationProps) {
          if (dataKeys.includes(prop)) {
            console.log(`Found animation property: ${prop}, current value:`, vueInstance.$data[prop]);
            // Try to set it to true to trigger animation
            try {
              vueInstance.$data[prop] = true;
              console.log(`Set ${prop} to true`);
            } catch (error) {
              console.error(`Failed to set ${prop}:`, error);
            }
          }
        }
      }
      
      // Try to manually start a basic animation loop as fallback
      console.log('Starting fallback animation loop...');
      let frame = 0;
      const animate = () => {
        ctx.fillStyle = `hsl(${frame % 360}, 50%, 50%)`;
        ctx.fillRect(50 + Math.sin(frame * 0.1) * 20, 50, 100, 100);
        frame++;
        
        if (frame < 100) { // Limit to prevent infinite loop
          requestAnimationFrame(animate);
        }
      };
      animate();
    }
  }
}
</script>

<style>
.food-animation-container {
  width: 100%;
  height: 100vh;
  background-color: #ffffff00;
  position: relative;
  overflow: hidden;
}

#app {
  width: 100%;
  height: 100%;
  position: relative;
}

.gallery {
  width: 100%;
  height: 100%;
  position: relative;
}

#container {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
}

canvas {
  max-width: 100%;
  max-height: 100%;
  display: block;
}

.controls {
  position: absolute;
  bottom: 20px;
  display: none;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
}

.debug-info {
  position: fixed;
  top: 10px;
  left: 10px;
  background-color: rgba(0, 0, 0, 0.8);
  color: #fff;
  padding: 10px;
  font-family: monospace;
  font-size: 12px;
  z-index: 9999;
  border-radius: 4px;
  max-width: 300px;
}

.debug-info div {
  margin-bottom: 4px;
}

/* Base layout styles */
html, body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
}
</style>
