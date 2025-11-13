<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { RouterLink } from 'vue-router'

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
      setTimeout(() => (showSection.value = true), 500)
    }
  }, 300)
})
</script>

<template>
  <div class="relative">
    <!-- Écran de chargement Sky-Hi -->
    <div
      v-if="!showSection"
      class="flex justify-center items-center m-0.5 md:m-0.5 h-[830px] md:h-[700px] bg-gray-900 rounded"
    >
      <h1 class="text-4xl md:text-4xl font-extrabold text-white flex space-x-2">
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

    <!-- SECTION HOW TO REGISTER (BUREAU) -->
    <section
      v-if="showSection"
      class="bg-white m-0.5 md:m-0.5 h-[830px] md:h-[700px] rounded py-8 px-6 md:px-20 transition-opacity duration-700 opacity-100"
    >
      <div class="max-w-6xl mx-auto">
        <div class="text-center mb-16">
          <h2 class="text-4xl md:text-4xl font-extrabold text-gray-900">
            How to <span class="text-orange-500">Register</span> at Our Office
          </h2>
          <p class="mt-4 text-gray-600 text-lg md:text-xl">
            Join the Sky-Hi community easily by visiting our registration office.  
            Here’s how the process works:
          </p>
        </div>

        <!-- Étapes alignées proprement -->
        <div class="relative flex flex-col md:flex-row md:space-x-8">
          <!-- Ligne verticale -->
          <div class="absolute left-6 md:left-8 top-0 h-full w-1 bg-orange-500/30 rounded"></div>

          <div class="space-y-10">
            <!-- Étape 1 -->
            <div class="flex items-start space-x-6">
              <div class="relative flex-shrink-0">
                <div
                  class="w-12 h-12 flex items-center justify-center bg-orange-500 text-white font-bold rounded-full text-lg border-4 border-gray-200 shadow-lg"
                >
                  1
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Visit Our Office</h3>
                <p class="text-gray-600 text-base leading-relaxed">
                  Come directly to our Sky-Hi Registration Office during opening hours.  
                  Our team will welcome you and guide you through the registration process.
                </p>
              </div>
            </div>

            <!-- Étape 2 -->
            <div class="flex items-start space-x-6">
              <div class="relative flex-shrink-0">
                <div
                  class="w-12 h-12 flex items-center justify-center bg-orange-500 text-white font-bold rounded-full text-lg border-4 border-gray-200  shadow-lg"
                >
                  2
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Bring Your Documents</h3>
                <p class="text-gray-600 text-base leading-relaxed">
                  Please bring your ID card or student card, and any supporting documents  
                  required for verification. Our staff will review them on-site.
                </p>
              </div>
            </div>

            <!-- Étape 3 -->
            <div class="flex items-start space-x-6">
              <div class="relative flex-shrink-0">
                <div
                  class="w-12 h-12 flex items-center justify-center bg-orange-500 text-white font-bold rounded-full text-lg border-4 border-gray-200 shadow-lg"
                >
                  3
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Complete Your Registration</h3>
                <p class="text-gray-600 text-base leading-relaxed">
                  Once verified, fill in the form provided at the desk and sign your  
                  membership agreement. You’ll receive a confirmation receipt immediately.
                </p>
              </div>
            </div>

            <!-- Étape 4 -->
            <div class="flex items-start space-x-6">
              <div class="relative flex-shrink-0">
                <div
                  class="w-12 h-12 flex items-center justify-center bg-orange-500 text-white font-bold rounded-full text-lg border-4 border-gray-200 shadow-lg"
                >
                  4
                </div>
              </div>
              <div>
                <h3 class="text-xl font-bold text-gray-900 mb-2">Get Your Welcome Kit</h3>
                <p class="text-gray-600 text-base leading-relaxed">
                  Finally, collect your Sky-Hi welcome package, including your ID badge  
                  and guide. You’re now officially part of our family!
                </p>
              </div>
            </div>
          </div>
        </div>

        <!-- Bouton retour -->
        <div class="mt-5 flex flex-wrap justify-center md:justify-start gap-4">
        
          <RouterLink :to="{ path: '/',  hash: '#home'}" class="px-6 py-3 border border-white/40 hover:bg-white/10 rounded-lg font-semibold transition-all duration-300">
            Back Home
          </RouterLink>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
section {
  animation: fadeInUp 0.8s ease-in-out;
}
@keyframes fadeInUp {
  0% {
    opacity: 0;
    transform: translateY(40px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
