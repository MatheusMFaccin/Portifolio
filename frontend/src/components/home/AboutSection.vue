<script setup>
import { aboutMeData, footer } from '../../data/homeData.js'
</script>

<template>
  <section id="sobre" class="relative pt-20 bg-neutral-900/50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="max-w-3xl mx-auto text-center pb-20">
        <span class="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-orange-400 mb-3">
          {{ aboutMeData.badge }}
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-8">
          {{ aboutMeData.title }}
        </h2>
        <div class="space-y-4 text-base md:text-lg text-neutral-300 leading-relaxed">
          <p v-for="paragraph in aboutMeData.paragraphs" :key="paragraph">{{ paragraph }}</p>
        </div>
      </div>

      <footer class="border-t border-neutral-800/60 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-400">
        <span>{{ footer.copyright }}</span>
        <span class="flex items-center gap-1.5">
          {{ footer.madeWith }}
          <i :class="`${footer.icon} ${footer.iconColor} text-[10px]`" aria-hidden="true" />
          {{ footer.suffix }}
        </span>
      </footer>
    </div>
  </section>
</template>
