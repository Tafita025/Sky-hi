<script setup lang="ts">
import { ref } from 'vue';
import { RouterLink } from 'vue-router';

const mobileMenuOpen = ref(false);
const langOpen = ref(false);

// Drapeaux via lien en ligne
const selectedLang = ref({
  code: 'en',
  label: 'English',
  flag: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg'
});

const toggleMobileMenu = () => {
  mobileMenuOpen.value = !mobileMenuOpen.value;
};

const toggleLangDropdown = () => {
  langOpen.value = !langOpen.value;
};

const selectLang = (lang: { code: string; label: string; flag: string }) => {
  selectedLang.value = lang;
  langOpen.value = false;
};
</script>

<template>
  <!-- Header -->
  <header class="flex justify-between items-center px-4 py-3 nav-bag rounded m-0.5 sticky top-0.5 z-20 shadow shadow-orange-100">
    <div>
      <a href="">
        <img src="" class="border p-2 px-2 object-center object-cover rounded-full" alt="S">
      </a>
    </div>

    <!-- Desktop nav -->
    <nav class="hidden md:flex">
      <ul class="flex flex-row gap-4 text-white">
        <li><a href="#home" class="hover:text-orange-400 transition-colors duration-300">Home</a></li>
        <li><a href="#about"  class="text-gray-200 hover:text-white transition">About</a></li>
        <li><a href="#service" class="text-gray-200 hover:text-white transition">Services</a></li>
        <li><a href="#formation" class="text-gray-200 hover:text-white transition">Formation</a></li>
        <li><a href="#faq" class="text-gray-200 hover:text-white transition">FAQ</a></li>
        <li><a href="#testimonials" class="text-gray-200 hover:text-white transition">Testimonials</a></li>
        <li><a href="#contact" class="text-gray-200 hover:text-white transition">Contact</a></li>
      </ul>
    </nav>

    <!-- Langue Desktop -->
    <div class="hidden md:flex relative ml-4">
      <button
        @click="toggleLangDropdown"
        class="flex items-center gap-2 px-3 py-1 rounded border border-gray-300 bg-gray-100 hover:bg-gray-200 focus:outline-none"
      >
        <img :src="selectedLang.flag" alt="" class="w-5 h-5 object-cover" />
        <span class="font-semibold text-gray-700">{{ selectedLang.label }}</span>
        <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M19 9l-7 7-7-7"></path>
        </svg>
      </button>

      <!-- Dropdown -->
      <div
        v-if="langOpen"
        class="absolute right-0 mt-1 w-44 bg-white border border-gray-300 rounded shadow-lg overflow-hidden z-50"
      >
        <div
          @click="selectLang({ code: 'en', label: 'English', flag: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg' })"
          class="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
        >
          <img src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg" class="w-5 h-5 object-cover" />
          <span>English</span>
        </div>
        <div
          @click="selectLang({ code: 'fr', label: 'Français', flag: 'https://static.xx.fbcdn.net/images/emoji.php/v9/tae/1/32/1f1eb_1f1f7.png' })"
          class="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
        >
          <img src="https://static.xx.fbcdn.net/images/emoji.php/v9/tae/1/32/1f1eb_1f1f7.png" class="w-5 h-5 object-cover" />
          <span>Français</span>
        </div>
      </div>
    </div>

    <!-- Mobile menu button 2x2 carrés -->
    <div class="md:hidden flex items-center">
      <button @click="toggleMobileMenu" class="flex flex-col gap-1 p-2">
        <div class="flex gap-1">
          <span class="w-3 h-3 bg-white rounded-sm"></span>
          <span class="w-3 h-3 bg-white rounded-sm"></span>
        </div>
        <div class="flex gap-1">
          <span class="w-3 h-3 bg-white rounded-sm"></span>
          <span class="w-3 h-3 bg-white rounded-sm"></span>
        </div>
      </button>
    </div>
  </header>

  <!-- Mobile menu -->
  <transition
    enter-active-class="transition transform ease-out duration-300"
    enter-from-class="opacity-0 scale-95 -translate-y-2"
    enter-to-class="opacity-100 scale-100 translate-y-0"
    leave-active-class="transition transform ease-in duration-200"
    leave-from-class="opacity-100 scale-100 translate-y-0"
    leave-to-class="opacity-0 scale-95 -translate-y-2"
  >
    <div v-if="mobileMenuOpen" class="fixed inset-0 z-40">
      <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="mobileMenuOpen = false"></div>

        <div class="absolute top-20 left-1/2 -translate-x-1/2 w-80 bg-white shadow-2xl rounded-xl border border-gray-200 p-5 z-50">
            <button @click="mobileMenuOpen = false" class="absolute top-3 right-3 text-gray-500 hover:text-gray-800 font-bold text-xl">×</button>

            <ul class="space-y-3 text-gray-800 mt-5">
            <li><a href="#home" class="hover:text-orange-400 transition-colors duration-300">Home</a></li>
            <li><a href="#about" class="block hover:text-blue-700 transition">About</a></li>
            <li><a href="#service" class="block hover:text-blue-700 transition">Services</a></li>
            <li><a href="#formation" class="block hover:text-blue-700 transition">Formation</a></li>
            <li><a href="#faq" class="block hover:text-blue-700 transition">FAQ</a></li>
            <li><a href="#testimonials" class="block hover:text-blue-700 transition">Testimonials</a></li>
            <li><a href="#contact" class="block hover:text-blue-700 transition">Contact</a></li>
            </ul>

            <!-- Langue mobile -->
            <div class="mt-4 relative">
                <button
                    @click="langOpen = !langOpen"
                    class="flex items-center gap-2 px-3 py-1 rounded border border-gray-300 bg-gray-100 w-full justify-between"
                >
                    <img :src="selectedLang.flag" alt="" class="w-5 h-5 object-cover" />
                    <span>{{ selectedLang.label }}</span>
                    <svg class="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
                    </svg>
                </button>

                <div v-if="langOpen" class="absolute right-0 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg overflow-hidden z-50">
                    <div
                    @click="selectLang({ code: 'en', label: 'English', flag: 'https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg' })"
                    class="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                    <img src="https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg" class="w-5 h-5 object-cover" />
                    <span>English</span>
                    </div>
                    <div
                    @click="selectLang({ code: 'fr', label: 'Français', flag: 'https://static.xx.fbcdn.net/images/emoji.php/v9/tae/1/32/1f1eb_1f1f7.png' })"
                    class="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer"
                    >
                    <img src="https://static.xx.fbcdn.net/images/emoji.php/v9/tae/1/32/1f1eb_1f1f7.png" class="w-5 h-5 object-cover" />
                    <span>Français</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
  </transition>
</template>

<style scoped>
.nav-bag {
  background: linear-gradient(160deg, #2e03b0, #ddc705);
}
</style>
