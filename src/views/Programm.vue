<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { ref, onMounted } from 'vue'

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
      // Petit délai avant d'afficher la section
      setTimeout(() => {
        showSection.value = true
      }, 500)
    }
  }, 300)
})
</script>

<template>
  <div class="relative">
    <!-- Animation SKY-HI avant la section -->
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

    <!-- SECTION PROGRAM -->
    <section
      v-if="showSection"
      class="relative bg-gray-50 overflow-hidden py-20 px-6 md:px-12 transition-opacity duration-700 opacity-100"
    >
      <!-- Bulles en arrière-plan -->
      <div class="absolute inset-0 -z-10">
        <span
          class="bubble"
          style="--size:100px; --left:5%; --delay:0s; --duration:8s;"
        ></span>
        <span
          class="bubble"
          style="--size:80px; --left:20%; --delay:1s; --duration:6s;"
        ></span>
        <span
          class="bubble"
          style="--size:120px; --left:40%; --delay:0.5s; --duration:10s;"
        ></span>
        <span
          class="bubble"
          style="--size:90px; --left:60%; --delay:2s; --duration:7s;"
        ></span>
        <span
          class="bubble"
          style="--size:70px; --left:75%; --delay:1.2s; --duration:9s;"
        ></span>
        <span
          class="bubble"
          style="--size:110px; --left:90%; --delay:2.5s; --duration:11s;"
        ></span>
      </div>

      <div class="max-w-7xl mx-auto flex flex-col md:flex-row gap-8 items-start">
        <!-- Bordure stylisée gauche -->
        <div
          class="hidden md:block w-1 bg-gradient-to-b from-orange-500 to-orange-300 rounded-full h-full animate-pulse"
        ></div>

        <!-- Contenu -->
        <div class="flex-1 space-y-6">
          <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900">
            Our <span class="text-orange-500">Program</span>
          </h2>
          <p class="text-gray-600 text-lg md:text-xl">
            Explore our carefully designed programs to enhance your skills and
            accelerate your career. From beginner courses to advanced workshops,
            we have everything you need to succeed.
          </p>

          <div
            class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <div
              class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Beginner Program
              </h3>
              <p class="text-gray-600 text-sm">
                Start with fundamentals and build your confidence in English
                step by step.
              </p>
              <div
                class="absolute top-0 right-0 w-28 h-28 bg-orange-300/50 rounded-full animate-bounce-slow -translate-x-6 -translate-y-6"
              ></div>
            </div>

            <div
              class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Intermediate Program
              </h3>
              <p class="text-gray-600 text-sm">
                Improve your communication skills and gain confidence for
                real-life situations.
              </p>
              <div
                class="absolute bottom-0 left-0 w-24 h-24 bg-orange-300/40 rounded-full animate-bounce-slow translate-x-6 translate-y-6"
              ></div>
            </div>

            <div
              class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300 relative overflow-hidden"
            >
              <h3 class="text-xl font-bold text-gray-900 mb-2">
                Advanced Program
              </h3>
              <p class="text-gray-600 text-sm">
                Master English fluency, professional writing, and advanced
                conversation skills.
              </p>
              <div
                class="absolute top-1/2 right-0 w-32 h-32 bg-orange-300/30 rounded-full animate-bounce-slow translate-x-10 -translate-y-1/2"
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-12 flex justify-center">
        <RouterLink
          :to="{ path: '/', hash: '#about'}"
          class="relative inline-block px-8 py-3 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-gray-900 font-semibold text-lg shadow-lg hover:bg-white/30 hover:scale-105 transition-all duration-300"
        >
          Back Home
          <span
            class="absolute inset-0 rounded-full bg-orange-400/30 blur-xl opacity-0 hover:opacity-100 transition-all duration-500 pointer-events-none"
          ></span>
        </RouterLink>
      </div>
    </section>
  </div>
</template>
<style scoped>
/* --- ANIMATION DES BULLES DE FOND --- */
.bubble {
  position: absolute;
  bottom: -150px;
  width: var(--size);
  height: var(--size);
  background-color: rgba(255, 165, 0, 0.5);
  border-radius: 50%;
  left: var(--left);
  animation: float var(--duration) ease-in-out infinite;
  animation-delay: var(--delay);
  box-shadow: 0 0 20px rgba(255, 165, 0, 0.6);
  z-index: 0;
}

/* --- Animation “float” visible --- */
@keyframes float {
  0% {
    transform: translateX(0) translateY(0) scale(1);
    opacity: 1;
  }
  25% {
    transform: translateX(30px) translateY(-100px) scale(1.05);
    opacity: 0.9;
  }
  50% {
    transform: translateX(-20px) translateY(-200px) scale(0.95);
    opacity: 0.8;
  }
  75% {
    transform: translateX(20px) translateY(-300px) scale(1);
    opacity: 0.9;
  }
  100% {
    transform: translateX(0) translateY(-400px) scale(1.1);
    opacity: 0;
  }
}

/* --- Animation lente sur les bulles des cartes --- */
@keyframes bounceSlow {
  0%, 100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-25px);
  }
}
.animate-bounce-slow {
  animation: bounceSlow 5s ease-in-out infinite;
}
</style>

