<script setup lang="ts">
import { ref } from 'vue'
import ChatAssistant from '@/components/ChatAssistant.vue'

const isOpen = ref(false)

function toggleChat() {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div>
    <!-- Bouton flottant -->
    <button
      @click="toggleChat"
      class="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-orange-500 shadow-lg hover:bg-orange-600 transition-all duration-300 flex items-center justify-center z-50"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
        <path stroke-linecap="round" stroke-linejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.962 9.962 0 01-4.472-1.034L3 20l1.034-4.472A9.962 9.962 0 013 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    </button>

    <!-- Overlay -->
    <transition name="fade">
      <div
        v-if="isOpen"
        class="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
        @click="toggleChat"
      ></div>
    </transition>

    <!-- Chat ouvert -->
    <transition name="fade">
      <div v-if="isOpen" class="fixed top-24 right-6 w-[300px] md:w-[360px] h-[480px] z-50 rounded-2xl overflow-hidden shadow-xl">
        <ChatAssistant class="h-full" />
      </div>
    </transition>
  </div>
</template>

<style scoped>
.fade-enter-active, .fade-leave-active {
  transition: all 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
.fade-enter-to, .fade-leave-from {
  opacity: 1;
  transform: translateY(0);
}
</style>
