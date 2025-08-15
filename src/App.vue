<script setup>
import FoodAnimation from './components/FoodAnimation.vue'
</script>

<template>
  <div id="app">
    <FoodAnimation />
  </div>
</template>

<style>
/* Reset and base styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html, body, #app {
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #ffffff00;
}

/* #app {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
} */
 #app {
 overflow: visible;
} 
</style>
