<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useFaqStore } from '@/store/useFaqStore'

const faqStore = useFaqStore()
const userInput = ref('')
const messages = ref<{ sender: string; text: string }[]>([])
const isTyping = ref(false)

// Ajouter un message initial
onMounted(() => {
  messages.value.push({ sender: 'bot', text: "Hello! I'm the SkyHi English chatbot. How can I help you today?" })
});

function sendMessage() {
  if (!userInput.value.trim()) return
  const question = userInput.value

  messages.value.push({ sender: 'user', text: question })
  userInput.value = ''
  isTyping.value = true

  setTimeout(() => {
    const answer = faqStore.findAnswer(question)
    messages.value.push({ sender: 'bot', text: answer })
    isTyping.value = false
  }, 1000)
};

function useSuggestion(text: string) {
  userInput.value = text
  sendMessage()
};
</script>
<template>
  <div class="min-h-screen   flex flex-col items-center justify-start bg-gradient-to-b from-orange-50 to-white p-4 md:p-6">
    <!-- Titre en haut -->
    <h2 class="text-xl md:text-xl font-bold mb-4 text-orange-800 mt-2 md:mt-1 text-center">
      🤖 SkyHi English Assistant
    </h2>

    <!-- Conteneur Chat -->
    <div
      class="bg-white/70 backdrop-blur-md rounded-2xl shadow-lg w-full max-w-xs sm:max-w-sm md:max-w-md flex flex-col h-[400px] md:h-[380px]"
    >
      <!-- Messages -->
      <div class="flex-1 overflow-y-auto p-3 space-y-3">
        <div
          v-for="(msg, i) in messages"
          :key="i"
          :class="msg.sender === 'user' ? 'text-right' : 'text-left'"
        >
          <div
            :class="[
              'inline-block px-3 py-2 rounded-2xl text-sm md:text-sm shadow max-w-[90%]',
              msg.sender === 'user'
                ? 'bg-orange-500 text-white rounded-br-none'
                : 'bg-gray-100 text-gray-800 rounded-bl-none',
            ]"
          >
            {{ msg.text }}
          </div>
        </div>

        <!-- Animation typing -->
        <div v-if="isTyping" class="text-left">
          <div class="bg-gray-100 rounded-2xl px-3 py-2 inline-block animate-pulse">
            <span class="text-gray-600 text-sm">Typing...</span>
          </div>
        </div>
      </div>

      <!-- Input -->
      <div class="p-3 border-t  border-gray-300 flex flex-col gap-2 ">
        <!-- Suggestions -->
        <div class="flex flex-wrap gap-2 justify-center">
          <button
            v-for="(faq, i) in faqStore.faqs.slice(0, 5)"
            :key="i"
            @click="useSuggestion(faq.q)"
            class="text-xs px-2 py-1 bg-orange-100 hover:bg-orange-200 text-orange-700 rounded-full transition-all duration-300"
          >
            {{ faq.q }}
          </button>
        </div>

        <div class="flex gap-2">
          <input
            v-model="userInput"
            required
            @keyup.enter="sendMessage"
            type="text"
            placeholder="Ask something..."
            class="flex-1 p-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400 focus:outline-none text-sm"
          />
          <button
            @click="sendMessage"
            class="px-4 py-2 bg-orange-500 text-white rounded-xl hover:bg-orange-600 transition-all duration-300 text-sm"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  </div>
</template>
