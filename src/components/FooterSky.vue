<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>
<template>
      <section class="relative overflow-hidden bg-gradient-to-br from-[#0a0a23] via-[#121242] to-[#ff8c00] text-white m-0.5 rounded">
  <!-- Texture cubes -->
  <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 rounded-2xl"></div>

  <div class="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-12 grid grid-cols-1 md:grid-cols-4 gap-12">
    <!-- Logo et description -->
    <div class="space-y-4">
      <h2 class="text-2xl font-extrabold text-orange-400">Sky-hi</h2>
      <p class="text-gray-300 text-sm">
        Empowering learners worldwide with top-quality courses and professional guidance.
      </p>
    </div>

    <!-- Liens rapides -->
    <div class="space-y-4">
      <h3 class="font-semibold text-lg text-white mb-2">Quick Links</h3>
      <ul class="space-y-2 text-gray-300 text-sm">
        <li><RouterLink to="/" class="hover:text-orange-400 transition-colors duration-300">Home</RouterLink></li>
        <li><a href="#about" class="hover:text-orange-400 transition-colors duration-300">About</a></li>
        <li><a href="#service" class="hover:text-orange-400 transition-colors duration-300">Services</a></li>
        <li><a href="#formation" class="hover:text-orange-400 transition-colors duration-300">Formation</a></li>
      </ul>
    </div>

    <!-- Support -->
    <div class="space-y-4">
      <h3 class="font-semibold text-lg text-white mb-2">Support</h3>
      <ul class="space-y-2 text-gray-300 text-sm">
        <li><a href="#" class="hover:text-orange-400 transition-colors duration-300">Help Center</a></li>
        <li><a href="#" class="hover:text-orange-400 transition-colors duration-300">FAQs</a></li>
        <li><a href="#" class="hover:text-orange-400 transition-colors duration-300">Terms & Conditions</a></li>
        <li><a href="#" class="hover:text-orange-400 transition-colors duration-300">Privacy Policy</a></li>
      </ul>
    </div>

    <!-- Contact -->
    <div class="space-y-4">
      <h3 class="font-semibold text-lg text-white mb-2">Contact</h3>
      <ul class="space-y-2 text-gray-300 text-sm">
        <li>Email: <a href="mailto:contact@sky-hi.com" class="hover:text-orange-400 transition-colors duration-300">contact@sky-hi.com</a></li>
        <li>Phone: <a href="tel:+261341234567" class="hover:text-orange-400 transition-colors duration-300">+261 34 45 367 83(Avaradoha) | +261 38 13 524 37(Ampasika)</a></li>
        <li>Address: Ampasika Itaosy | Avaradoha Shell, Antananarivo</li>
      </ul>
      <div class="flex space-x-4 mt-4">
        <a href="#" class="text-gray-300 hover:text-orange-400 transition-colors duration-300">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="#" class="text-gray-300 hover:text-orange-400 transition-colors duration-300">
          <i class="fab fa-twitter"></i>
        </a>
        <a href="#" class="text-gray-300 hover:text-orange-400 transition-colors duration-300">
          <i class="fab fa-linkedin-in"></i>
        </a>
      </div>
    </div>
  </div>

  <!-- Copyright -->
  <div class="border-t border-gray-700 mt-2 pt-3 p-4 text-center text-white text-sm">
    &copy; 2025 Sky-hi. All rights reserved.
  </div>
</section>
</template>