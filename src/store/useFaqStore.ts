import { defineStore } from 'pinia'

export const useFaqStore = defineStore('faq', {
  state: () => ({
    faqs: [
      { q: "What are your opening hours?", a: "We are open from Monday to Friday, from 8 AM to 5 PM.", showInSuggestions: true },
      { q: "Is there a placement test?", a: "Yes, new students take a short placement test to determine their level.", showInSuggestions: true }, 
      { q: "How can I register?", a: "You can register at our office Ampasika(Itaosy).", showInSuggestions: true },
      { q: "Where is your center located?", a: "Our main campus is in Antananarivo,Ampasika Itaosy near nathan clinics", showInSuggestions: true },
      { q: "Do you provide online classes?", a: "Sorry! We don't yet providing an online classe for the moments!", showInSuggestions: false },
      { q: "Do you have native English teachers?", a: "Yes, some of our teachers are native speakers and all are certified professionals.", showInSuggestions: true },

      // Questions “cachées”
      { q: "hello", a: "Hi there! How can I help you today?", showInSuggestions: false },
      { q: "I'm fine", a: "That's great How can I help you today?", showInSuggestions: false },
      { q: "good morning", a: "Good morning! How are you today?", showInSuggestions: false },
      { q: "Can you give me a contact", a: "You can call us with 038 13 524 37(Itaosy),034 45 367 83(Avaradoha) or checking or facebook pages sky-hi madagascar official.", showInSuggestions: false},
    ],
  }),

  actions: {
    findAnswer(userQuestion: string, exactMatch = false) {
      const input = userQuestion.toLowerCase().trim()

      if (exactMatch) {
        // 🔹 correspondance exacte pour suggestions
        const match = this.faqs.find(faq => faq.q.toLowerCase() === input)
        return match ? match.a : "🤖 Sorry, I don’t have an answer for that question."
      }

      // 🔹 correspondance approximative pour input libre
      const match = this.faqs.find(faq =>
        faq.q.toLowerCase() === input || faq.q.toLowerCase().includes(input)
      )
      return match ? match.a : "🤖 Sorry, I don’t have an answer for that question."
    },

    addHiddenFaq(q: string, a: string) {
      this.faqs.push({ q, a, showInSuggestions: false })
    },
  },
})
