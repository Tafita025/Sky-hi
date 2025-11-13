<script setup lang="ts">

import NavBar from './components/NavBar.vue';
import ChatWidget from './views/ChatWidget.vue';

</script>

<template>
  <NavBar />
  <RouterView />
  <ChatWidget />
</template>

<style scoped>
</style>
