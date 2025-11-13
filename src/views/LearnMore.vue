<script setup lang="ts">
import FooterSky from '@/components/FooterSky.vue';
import FooterSp from '@/components/FooterSp.vue';
import { ref, onMounted } from 'vue'

const letters = ['S','k','y','-','h','i']
const coloredIndex = ref(0)
const showSection = ref(false)

onMounted(() => {
  let index = 0
  const interval = setInterval(() => {
    coloredIndex.value = index + 1
    index++
    if(index === letters.length){
      clearInterval(interval)
      // délai avant de montrer la section
      setTimeout(() => {
        showSection.value = true
      }, 500)
    }
  }, 300) // 300ms entre chaque lettre
});
</script>
<template>
      <div class="relative">
    <div v-if="!showSection" class="flex  rounded  justify-center items-center m-0.5 md:m-0.5 h-[830px] md:h-[700px] bg-gray-900">
        <h1 class="text-6xl md:text-8xl font-extrabold text-white flex space-x-2">
            <span 
            v-for="(letter, index) in letters" 
            :key="index"
            :class="{'text-orange-500': index < coloredIndex, 'text-white': index >= coloredIndex}"
            class="transition-colors duration-500"
            >
            {{ letter }}
            </span>
        </h1>
    </div>

    <!-- Section Learn More -->
    <section v-if="showSection"
      class="relative overflow-hidden bg-gradient-to-br from-[#0a0a23] via-[#121242] to-[#ff8c00] text-white m-0.5 rounded py-24 px-6 md:px-12 transition-opacity duration-700 opacity-100"
    >
    <!-- Fond cubes -->
    <div
      class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 rounded-2xl"
    ></div>

    <div class="relative z-10 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
      <!-- Texte -->
      <div class="space-y-6 text-center md:text-left">
        <h2 class="text-4xl md:text-5xl font-extrabold leading-tight">
          Learn More About <span class="text-orange-400">Sky-hi</span>
        </h2>

        <p class="text-gray-200 text-lg leading-relaxed">
          Discover how Sky-hi empowers students with modern, interactive learning solutions.  
          Explore our courses, mentorship programs, and global community.
        </p>

        <ul class="text-gray-300 space-y-2">
          <li>🚀 Interactive learning modules</li>
          <li>🌍 Join a global community of learners</li>
          <li>💡 Mentorship and personalized guidance</li>
          <li>📈 Build real-world skills and projects</li>
        </ul>

        <div class="mt-10 flex flex-wrap justify-center md:justify-start gap-4">
          <button class="px-6 py-3 bg-orange-500 hover:bg-orange-400 rounded-lg font-semibold shadow-lg shadow-orange-500/30 transition-all duration-300">
            Contact Us
          </button>
          <RouterLink :to="{ path: '/',  hash: '#home'}" class="px-6 py-3 border border-white/40 hover:bg-white/10 rounded-lg font-semibold transition-all duration-300">
            Back Home
          </RouterLink>
        </div>
      </div>

      <!-- Image -->
      <div class="relative flex justify-center md:justify-end">
        <img
          src=""
          alt="Learning concept"
          class="rounded-2xl shadow-2xl w-[340px] md:w-[480px] object-cover transition-transform duration-700 hover:scale-105"
        />
        <div class="absolute -bottom-12 right-10 w-40 h-40 bg-orange-500/40 blur-3xl rounded-full"></div>
      </div>
    </div>
  </section>
  <!-- <FooterSp /> -->
   <FooterSky />
  </div>
</template>