<template>
  <div class="app-container">
    <div class="background-overlay"></div>
    <RouterView />
  </div>
</template>

<style>
.app-container {
  position: relative;
  min-height: 100vh;
}

.background-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('@/assets/images/background.png');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  filter: brightness(0.3);
  z-index: -1;
}
</style>
