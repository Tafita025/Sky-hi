<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

// logique d’animation du texte "Sky-Hi"
const letters = ['S', 'k', 'y', '-', 'H', 'i']
const coloredIndex = ref(0)
const showSection = ref(false)

onMounted(() => {
  let index = 0
  const interval = setInterval(() => {
    coloredIndex.value = index + 1
    index++
    if (index === letters.length) {
      clearInterval(interval)
      setTimeout(() => {
        showSection.value = true
      }, 600) // petit délai avant d’afficher la vidéo
    }
  }, 300)
})
</script>

<template>
  <div class="relative">
    <!-- Animation Sky-Hi avant l’apparition de la vidéo -->
    <div
      v-if="!showSection"
      class="flex justify-center items-center m-0.5 md:m-0.5 h-[830px] md:h-[700px] bg-gray-900 rounded"
    >
      <h1 class="text-6xl md:text-8xl font-extrabold text-white flex space-x-2">
        <span
          v-for="(letter, index) in letters"
          :key="index"
          :class="{
            'text-orange-500': index < coloredIndex,
            'text-white': index >= coloredIndex
          }"
          class="transition-colors duration-500"
        >
          {{ letter }}
        </span>
      </h1>
    </div>

    <!-- Section vidéo principale -->
    <section
      v-if="showSection"
      class="relative w-auto m-0.5 md:m-0.5 h-[830px] md:h-[700px] rounded overflow-hidden py-20 md:py-0 flex items-center justify-center transition-opacity duration-700 opacity-100"
    >
      <!-- Vidéo en arrière-plan -->
      <video
        autoplay
        muted
        loop
        playsinline
        class="absolute top-0 left-0 w-full h-full object-cover"
      >
        <source src="/public/img/bg.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <!-- Overlay sombre -->
      <div class="absolute inset-0 bg-black/50"></div>

      <!-- Contenu -->
      <div
        class="relative z-10 max-w-5xl px-6 md:px-12 flex flex-col items-center gap-8 text-center"
      >
        <h2 class="text-3xl md:text-5xl font-extrabold text-white animate-fade-in">
          Our <span class="text-orange-400">History</span>
        </h2>
        <p class="text-gray-200 text-base md:text-lg animate-fade-in delay-200">
          Discover how we started and the journey that shaped our education
          programs. Our passion for teaching has inspired thousands of students
          to achieve their dreams.
        </p>

        <!-- Cartes responsive -->
        <div
          class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full animate-fade-in delay-400"
        >
          <div
            class="bg-white/20 backdrop-blur-md rounded-xl p-6 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <h3 class="text-xl font-bold text-white mb-2">Founded in 2023</h3>
            <p class="text-gray-200 text-sm">
              We started with a small team of passionate educators.
            </p>
          </div>
          <div
            class="bg-white/20 backdrop-blur-md rounded-xl p-6 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <h3 class="text-xl font-bold text-white mb-2">125+ Students</h3>
            <p class="text-gray-200 text-sm">
              Thousands of students have grown with our programs.
            </p>
          </div>
          <div
            class="bg-white/20 backdrop-blur-md rounded-xl p-6 hover:scale-105 transition-all duration-300 shadow-lg"
          >
            <h3 class="text-xl font-bold text-white mb-2">Award Winning</h3>
            <p class="text-gray-200 text-sm">
              Recognized for excellence in education and innovation.
            </p>
          </div>
        </div>
      </div>

      <!-- Bouton retour -->
      <div
        class="px-4 p-2 absolute bottom-[25px] left-4 rounded bg-orange-500 hover:bg-orange-600 text-white"
      >
        <RouterLink :to="{path:'/', hash:'#about'}">Back Home</RouterLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
/* Animation fade-in */
@keyframes fadeIn {
  0% {
    opacity: 0;
    transform: translateY(20px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

.animate-fade-in {
  animation: fadeIn 1s ease forwards;
}

.animate-fade-in.delay-200 {
  animation-delay: 0.2s;
}

.animate-fade-in.delay-400 {
  animation-delay: 0.4s;
}
</style>
