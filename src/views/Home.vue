<script setup lang="ts">
import FooterSky from '@/components/FooterSky.vue'
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { RouterLink } from 'vue-router'

interface Testimonial {
  name: string
  role: string
  message: string
  avatar: string
}

const testimonials = ref<Testimonial[]>([
  {
    name: 'Alice Johnson',
    role: 'Student',
    message: 'Sky-hi transformed my English skills! The courses are engaging and the mentors are amazing.',
    avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
  },
  {
    name: 'Michael Smith',
    role: 'Professional',
    message: 'Thanks to Sky-hi, I improved my communication and got a promotion at work!',
    avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
  },
  {
    name: 'Sophia Lee',
    role: 'Student',
    message: 'The interactive online courses made learning so easy and fun. Highly recommend!',
    avatar: 'https://randomuser.me/api/portraits/women/65.jpg'
  },
])

const currentIndex = ref(0)
let interval: number | undefined

const prevTestimonial = () => {
  currentIndex.value =
    currentIndex.value === 0 ? testimonials.value.length - 1 : currentIndex.value - 1
}

const nextTestimonial = () => {
  currentIndex.value =
    currentIndex.value === testimonials.value.length - 1 ? 0 : currentIndex.value + 1
}

// Autoplay toutes les 5 secondes
onMounted(() => {
  interval = window.setInterval(() => {
    nextTestimonial()
  }, 5000)
})

onBeforeUnmount(() => {
  clearInterval(interval)
})

// Liste des questions/réponses
interface FaqItem {
  question: string
  answer: string
  open: boolean
}  

const faqs = ref<FaqItem[]>([
  {
    question: "How do I find Sky-hi?",
    answer: "You can easily find Sky-hi by visiting our website or using our mobile app. Join our community today!",
    open: false,
  },
  {
    question: "What courses are available?",
    answer: "Sky-hi offers beginner, intermediate, and advanced English courses, plus specialized training for professional development.",
    open: false,
  },
  {
    question: "Can I learn online?",
    answer: "Yes! All our courses are available online, with interactive lessons and support from experienced instructors.",
    open: false,
  },
  {
    question: "Are there any free resources?",
    answer: "We provide free learning materials, tips, and tutorials for all students, alongside our premium courses.",
    open: false,
  },
  {
    question: "How do I contact support?",
    answer: "You can contact our support via email, live chat, or through the help section on our website.",
    open: false,
  },
])

// Toggle question open/close avec check TS
const toggleFaq = (index: number) => {
  if (faqs.value[index]) {
    faqs.value[index]!.open = !faqs.value[index]!.open
  }
};
const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const submitForm = () => {
  // Ici tu peux ajouter ta logique pour envoyer le formulaire via API ou email
  console.log('Form submitted:', form.value)
  alert('Thank you! Your message has been sent.')
  form.value = { name: '', email: '', subject: '', message: '' }
};
const openTouch = ref(false);
</script>

<template>
  <!-- SECTION HERO -->
  <section
  id="home"
    class="relative overflow-hidden bg-gradient-to-br from-[#0a0a23] via-[#121242] to-[#ff8c00] text-white m-0.5 rounded"
  >
    <div
      class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 rounded-2xl"
    ></div>

    <div
      class="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-8 gap-12"
    >
      <!-- Texte -->
      <div class="max-w-xl text-center md:text-left space-y-3">
        <span
          class="inline-block bg-orange-500/90 backdrop-blur-md text-white text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-wide shadow-sm"
        >
          35k followers
        </span>

        <h1 class="text-3xl md:text-4xl font-extrabold leading-tight">
          Welcome to <span class="text-orange-400">Sky-hi</span>
        </h1>

        <p class="text-gray-200 text-lg leading-relaxed">
          Unlock your potential with modern learning.  
          Join a global community of ambitious students and start your success journey today.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
            <button
            @click="openTouch = true"
            class="px-4 py-2 rounded bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-lg shadow-orange-500/30 transition-all duration-300"
            >
                Get in Touch
            </button>
            <RouterLink to="/learn-more"
            class="px-4 py-2 rounded border border-white/40 hover:bg-white/10 text-white font-semibold transition-all duration-300"
            >
            Learn More
            </RouterLink>
        </div>
      </div>

      <!-- Image -->
      <div class="flex justify-center md:justify-end w-full md:w-[500px] relative">
        <img
          src="/public/img/students.jfif"
          alt="Modern student"
          class="rounded-2xl shadow-2xl w-[320px] md:w-[460px] object-cover h-full md:h-[600px] transition-transform duration-700 hover:scale-105"
        />
        <div class="absolute -bottom-10 right-10 w-40 h-25 bg-orange-500/40 blur-3xl rounded-full"></div>
      </div>
    </div>
  </section>

  <!-- SECTION ABOUT -->
  <section
    class="relative m-0.5 rounded-2xl overflow-hidden bg-white text-gray-800" id="about"
  >
    <div
      class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"
    ></div>

    <div
      class="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-16 flex flex-col md:flex-row items-center gap-12"
    >
      <!-- Image -->
      <div class="relative md:w-1/2 flex justify-center">
        <img
          src="/public/img/about.jfif"
          alt="Team learning"
          class="rounded-3xl shadow-2xl w-[90%] md:w-[85%] object-cover transition-transform duration-700 hover:scale-105"
        />
        <div class="absolute -bottom-10 -left-10 w-40 h-40 bg-orange-500/30 blur-3xl rounded-full"></div>
        <div class="absolute -top-10 right-0 w-24 h-24 bg-blue-500/20 blur-2xl rounded-full"></div>
      </div>

      <!-- Texte -->
      <div class="md:w-1/2 space-y-6 text-center md:text-left">
        <h2 class="text-3xl md:text-4xl font-extrabold leading-tight text-gray-900">
          About <span class="text-orange-500">Sky-hi</span>
        </h2>

        <p class="text-gray-600 text-lg leading-relaxed">
          At <span class="text-orange-500 font-semibold">Sky-hi</span>, we believe education should be accessible,
          inspiring, and connected to real-world success.  
          Our mission is to empower learners globally through innovative digital programs, expert mentors, and a strong community.
        </p>

        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
          <div
            class="bg-white border border-gray-100 shadow-md p-6 rounded-xl hover:shadow-lg transition-all duration-300"
          >
            <h3 class="text-xl font-semibold mb-2 text-orange-500">🚀 Mission</h3>
            <p class="text-gray-700 text-sm">
              Deliver high-quality, accessible education that transforms potential into professional excellence.
            </p>
          </div>

          <div
            class="bg-white border border-gray-100 shadow-md p-6 rounded-xl hover:shadow-lg transition-all duration-300"
          >
            <h3 class="text-xl font-semibold mb-2 text-orange-500">🌍 Vision</h3>
            <p class="text-gray-700 text-sm">
              Build a global learning hub that bridges students and innovation across continents.
            </p>
          </div>
        </div>

        <div class="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start">
            <RouterLink
              to="/programm"
                class="px-4 py-2 rounded bg-orange-500 hover:bg-orange-400 text-white font-semibold shadow-lg shadow-orange-500/30 transition-all duration-300"
              >
                Our programms
            </RouterLink>
            <RouterLink to="/historic"
              class="px-4 py-2 rounded border border-orange-500 hover:bg-orange-50 text-orange-500 font-semibold transition-all duration-300"
            >
              History
            </RouterLink>
        </div>
      </div>
    </div>
  </section>
<section class="relative bg-gray-50 overflow-hidden h-full md:h-[800px]" id="service">
  <!-- Bulles en arrière-plan -->
  <div class="absolute top-0 left-0 w-full h-full">
    <span class="bubble" style="--size:60px; --left:10%; --delay:0s;"></span>
    <span class="bubble" style="--size:40px; --left:30%; --delay:2s;"></span>
    <span class="bubble" style="--size:80px; --left:50%; --delay:1s;"></span>
    <span class="bubble" style="--size:50px; --left:70%; --delay:3s;"></span>
    <span class="bubble" style="--size:30px; --left:85%; --delay:1.5s;"></span>
  </div>

  <!-- Contenu de la section -->
  <div class="relative z-10 max-w-7xl mx-auto px-6 py-16 text-center">
      <div class="text-center space-y-4 mb-12">
        <h2 class="text-3xl md:text-4xl font-extrabold">
          Our <span class="text-orange-500">Services</span>
        </h2>
        <p class="text-gray-600 text-lg max-w-xl mx-auto">
          Discover how Sky-hi helps you achieve your goals with a range of tailored services designed for learners and professionals.
        </p>
        <RouterLink :to="{name: 'register'}" class="px-4 p-2 rounded bg-orange-500 text-white shadow shadow-orange-300">
            How to register
        </RouterLink>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- Carte service 1 -->
        <div class="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 mb-4 text-orange-500">
            <!-- Icône exemple -->
            <svg xmlns="http://www.w3.org/2000/svg" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 4a4 4 0 100-8 4 4 0 000 8zm0 10c-4.418 0-8-1.79-8-4v-2c0-1.105.895-2 2-2h12c1.105 0 2 .895 2 2v2c0 2.21-3.582 4-8 4z"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Personalized Coaching</h3>
          <p class="text-gray-600 text-sm">
            One-on-one guidance from experienced mentors to help you identify goals, stay motivated, and achieve success.
          </p>
        </div>

        <!-- Carte service 2 -->
        <div class="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 mb-4 text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 17v-6h6v6M9 11V7h6v4m3 10H6a2 2 0 01-2-2V5a2 2 0 012-2h6l2 2h5a2 2 0 012 2v10a2 2 0 01-2 2z"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Online Courses</h3>
          <p class="text-gray-600 text-sm">
            A wide range of self-paced online modules covering languages, business, technology and more.
          </p>
        </div>

        <!-- Carte service 3 -->
        <div class="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 mb-4 text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 14l9-5-9-5-9 5 9 5zm0 7V14m0 0L3 9m9 5l9-5"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Group Workshops</h3>
          <p class="text-gray-600 text-sm">
            Interactive sessions designed for groups, teams or companies looking to upskill together.
          </p>
        </div>

        <!-- Carte service 4 -->
        <div class="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 mb-4 text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 10h2l1-1h14l1 1h2M4 14h16v4H4v-4zM16 3v4m0 4v4m-8-8h8"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Certification Programs</h3>
          <p class="text-gray-600 text-sm">
            Earn recognized credentials to showcase your skills and advance your career with confidence.
          </p>
        </div>

        <!-- Carte service 5 -->
        <div class="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 mb-4 text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3-.895 3-2-1.343-2-3-2zm0 4a4 4 0 100-8 4 4 0 000 8zm0 10c-4.418 0-8-1.79-8-4v-2c0-1.105.895-2 2-2h12c1.105 0 2 .895 2 2v2c0 2.21-3.582 4-8 4z"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Student Support</h3>
          <p class="text-gray-600 text-sm">
            Dedicated support team available to help you navigate your courses, answer questions, and keep you on track.
          </p>
        </div>

        <!-- Carte service 6 -->
        <div class="p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-lg transition-all duration-300">
          <div class="w-12 h-12 mb-4 text-orange-500">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-full h-full" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M9 7h6m-3-3v12m-4 4h10a2 2 0 002-2v-6a2 2 0-00-2-2H5a2 2 0-00-2 2v6a2 2 0-002 2z"/>
            </svg>
          </div>
          <h3 class="text-xl font-semibold mb-2">Career Planning</h3>
          <p class="text-gray-600 text-sm">
            Strategic guidance and resources to help you plan your path from learning to professional success.
          </p>
        </div>

      </div>
    </div>
</section>
   <section class="relative m-0.5 rounded bg-gray-50 py-20 px-6 md:px-12" id="formation">
    <!-- Header -->
    <div class="max-w-7xl mx-auto text-center mb-12">
      <span class="inline-block bg-orange-500/90 text-white text-xs font-semibold px-4 py-1 rounded-full uppercase tracking-wide shadow-sm">
        🎓 Our Courses
      </span>
      <h2 class="text-3xl md:text-4xl font-extrabold mt-4 text-gray-900">
        Explore <span class="text-orange-400">Our Formations</span>
      </h2>
      <p class="text-gray-600 text-lg md:text-xl mt-4 max-w-2xl mx-auto">
        Sky-hi offers top-quality English courses for students of all levels. Choose your path and start learning today.
      </p>
    </div>

    <!-- Courses Grid -->
    <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      <!-- Card 1 -->
      <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300">
        <img 
          src="/public/img/deb.jfif" 
          alt="English for Beginners" 
          class="rounded-xl w-full h-48 object-cover obeject-center mb-4"
        />
        <h3 class="text-xl font-bold text-gray-900 mb-2">English for Beginners</h3>
        <p class="text-gray-600 text-sm">
          Start your English journey with our beginner-friendly course. Learn basic grammar, vocabulary, and communication skills.
        </p>
        <button class="mt-4 w-full py-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold rounded-lg transition-all duration-300">
          Details
        </button>
      </div>

      <!-- Card 2 -->
      <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300">
        <img 
          src="/public/img/avv.jfif" 
          alt="Intermediate English" 
          class="rounded-xl w-full h-48 object-center object-cover mb-4"
        />
        <h3 class="text-xl font-bold text-gray-900 mb-2">Intermediate English</h3>
        <p class="text-gray-600 text-sm">
          Improve your English skills with interactive lessons. Focus on grammar, reading, and conversation at an intermediate level.
        </p>
        <button class="mt-4 w-full py-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold rounded-lg transition-all duration-300">
          Details
        </button>
      </div>

      <!-- Card 3 -->
      <div class="bg-white rounded-2xl shadow-lg p-6 hover:shadow-2xl transition-all duration-300">
        <img 
          src="https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=400&q=80" 
          alt="Advanced English" 
          class="rounded-xl w-full h-48 object-cover mb-4"
        />
        <h3 class="text-xl font-bold text-gray-900 mb-2">Advanced English</h3>
        <p class="text-gray-600 text-sm">
          Master English with our advanced course. Focus on fluency, professional writing, and advanced conversation skills.
        </p>
        <button class="mt-4 w-full py-2 bg-orange-500 hover:bg-orange-400 text-white font-semibold rounded-lg transition-all duration-300">
          Details
        </button>
      </div>

      <!-- Ajoute plus de cartes ici si nécessaire -->
    </div>
  </section>
  <!-- SECTION FAQ -->
  <section class="m-0.5 rounded bg-gray-50 py-16 px-6 md:px-12" id="faq">
    <div class="max-w-4xl mx-auto text-center mb-12">
      <h2 class="text-3xl md:text-54l font-extrabold text-gray-900">
        Frequently Asked <span class="text-orange-400">Questions</span>
      </h2>
      <p class="text-gray-600 mt-4">
        Here are some of the common questions our students ask.
      </p>
    </div>

    <div class="max-w-4xl mx-auto space-y-4">
      <div
        v-for="(faq, index) in faqs"
        :key="index"
        class="bg-white rounded-xl shadow-md overflow-hidden border border-gray-200"
      >
        <!-- Question -->
        <button
          @click="toggleFaq(index)"
          class="w-full flex justify-between items-center px-6 py-4 text-left font-semibold text-gray-900 hover:bg-gray-100 transition-all duration-200"
        >
          <span>{{ faq.question }}</span>
          <span class="text-2xl font-bold text-orange-500">
            {{ faq.open ? "-" : "+" }}
          </span>
        </button>

        <!-- Answer avec transition -->
        <transition
          enter-active-class="transition-all duration-300 ease-out"
          enter-from-class="opacity-0 max-h-0"
          enter-to-class="opacity-100 max-h-96"
          leave-active-class="transition-all duration-200 ease-in"
          leave-from-class="opacity-100 max-h-96"
          leave-to-class="opacity-0 max-h-0"
        >
          <div v-if="faq.open" class="px-6 pb-4 text-gray-700">
            {{ faq.answer }}
          </div>
        </transition>
      </div>
    </div>
  </section>
   <!-- SECTION TESTIMONIALS -->
  <section class="relative m-0.5 rounded-lg bg-gray-50 py-20 px-6 md:px-12" id="testimonials">
    <div class="max-w-7xl mx-auto text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900">
        What Our <span class="text-orange-400">Students Say</span>
      </h2>
      <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
        Hear from our learners who have transformed their skills and careers with Sky-hi.
      </p>
    </div>

    <div class="relative max-w-3xl mx-auto">
      <!-- Slides -->
      <div class="overflow-hidden rounded shadow-lg bg-white p-6">
        <div
          class="transition-transform duration-500 flex"
          :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
        >
          <div
            v-for="(t, index) in testimonials"
            :key="index"
            class="flex-shrink-0 w-full flex flex-col items-center text-center space-y-4"
          >
            <img
              :src="t.avatar"
              alt="Avatar"
              class="w-24 h-24 rounded-full object-cover shadow-md"
            />
            <p class="text-gray-700 text-lg italic max-w-[300px]">"{{ t.message }}"</p>
            <h3 class="text-xl font-semibold text-gray-900">{{ t.name }}</h3>
            <span class="text-orange-500 text-sm">{{ t.role }}</span>
          </div>
        </div>
      </div>
      <!-- Dots de pagination -->
      <div class="flex justify-center mt-6 space-x-2">
        <span
          v-for="(_, idx) in testimonials"
          :key="idx"
          @click="currentIndex = idx"
          :class="[
            'w-3 h-3 rounded-full cursor-pointer transition-all',
            currentIndex === idx ? 'bg-orange-500' : 'bg-gray-300'
          ]"
        ></span>
      </div>
    </div>
  </section>
  <section class="relative m-0.5 rounded-lg bg-gray-50 py-20 px-6 md:px-12" id="contact">
    <div class="max-w-7xl mx-auto text-center mb-12">
      <h2 class="text-3xl md:text-4xl font-extrabold text-gray-900">
        Get in <span class="text-orange-400">Touch</span>
      </h2>
      <p class="text-gray-600 mt-4 max-w-2xl mx-auto">
        Have questions or want to work with us? Fill out the form below or reach out directly.
      </p>
    </div>

    <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
      <!-- Formulaire -->
      <form @submit.prevent="submitForm" class="bg-white p-8 rounded-2xl shadow-lg space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <input
            v-model="form.name"
            type="text"
            placeholder="Your Name"
            required
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
          />
          <input
            v-model="form.email"
            type="email"
            placeholder="Your Email"
            required
            class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
          />
        </div>

        <input
          v-model="form.subject"
          type="text"
          placeholder="Subject"
          required
          class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
        />

        <textarea
          v-model="form.message"
          placeholder="Your Message"
          rows="5"
          required
          class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
        ></textarea>

        <button
          type="submit"
          class="w-full py-3 bg-orange-500 hover:bg-orange-400 text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
        >
          Send Message
        </button>
      </form>

      <!-- Contact Direct -->
      <!-- <h2 class="text-1xl md:text-2xl font-extrabold text-gray-900">
      <span class="text-orange-400">Support</span>
   </h2> -->
      <div class="flex flex-col justify-center space-y-6 bg-white p-8 rounded-2xl shadow-lg">
        <div class="flex items-center gap-4">
          <div class="text-orange-500 text-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12H8m0 0l4-4m0 8l-4-4m8-8a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
          </div>
          <div>
            <h4 class="font-semibold text-gray-900">Email</h4>
            <p class="text-gray-600">contact@sky-hi.com</p>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-orange-500 text-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5h2l3 7-1 2h7l3-7H3zM5 19a3 3 0 003 3h8a3 3 0 003-3v-6H5v6z"/>
            </svg>
          </div>
          <div>
            <h4 class="font-semibold text-gray-900">Phone</h4>
            <p class="text-gray-600">+261 34 12 345 67</p>
          </div>
        </div>

        <div class="flex items-center gap-4">
          <div class="text-orange-500 text-2xl">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 11c0 1.657-1.343 3-3 3s-3-1.343-3-3 1.343-3 3-3 3 1.343 3 3zm0 0v6m0 4v-2a2 2 0 012-2h4a2 2 0 012 2v2m-8-8h8"/>
            </svg>
          </div>
          <div>
            <h4 class="font-semibold text-gray-900">Address</h4>
            <p class="text-gray-600">Ampasika Itaosy | Avaradoha Shell, Antananarivo MADA</p>
          </div>
        </div>
      </div>
    </div>
  </section>

<!-- model de formulaire -->
    <div v-if="openTouch"  class="fixed inset-0 z-40 ">
        <div class="absolute inset-0 bg-black/40 backdrop-blur-sm" @click="openTouch = false"></div>

        <div class="absolute top-20 left-1/2 -translate-x-1/2 w-90 bg-white shadow-2xl mt-10 rounded-xl border border-gray-200 p-5 z-50">
            <h1 class="text-2xl md:text-4xl text-orange-600 text-center mb-3 font-bold">Send Information</h1>
            <form @submit.prevent="submitForm" class=" space-y-6">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <input
                        v-model="form.name"
                        type="text"
                        placeholder="Your Name"
                        required
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                    />
                    <input
                        v-model="form.email"
                        type="email"
                        placeholder="Your Email"
                        required
                        class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                    />
                </div>

                <input
                v-model="form.subject"
                type="text"
                placeholder="Subject"
                required
                class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                />

                <textarea
                v-model="form.message"
                placeholder="Your Message"
                rows="5"
                required
                class="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-orange-400"
                ></textarea>

                <button
                type="submit"
                class="w-full py-3 bg-orange-500 hover:bg-orange-400 text-white font-semibold rounded-lg shadow-lg transition-all duration-300"
                >
                Send Message
                </button>
            </form>

        </div>
    </div>
    <FooterSky />
</template>

<style scoped>
section {
  font-family: 'Inter', sans-serif;
}
.bubble {
  position: absolute;
  bottom: -100px;
  width: var(--size);
  height: var(--size);
  background-color: rgba(255, 165, 0, 0.3);
  border-radius: 50%;
  left: var(--left);
  animation: bounce 6s infinite ease-in-out;
  animation-delay: var(--delay);
}

@keyframes bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-200px); }
}
</style>
