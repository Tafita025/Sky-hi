<script setup lang="ts">

import Foot from './components/Foot.vue';
import FooterSky from './components/FooterSky.vue';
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
