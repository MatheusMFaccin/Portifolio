<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { contactEmail, socialLinks } from '../../data/homeData.js'

const profiles = socialLinks.filter((l) => ['GitHub', 'LinkedIn'].includes(l.label))

const copied = ref(false)
let timer

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(contactEmail)
  } catch {
    // Sem a Clipboard API (ex.: site servido em http)
    const ta = document.createElement('textarea')
    ta.value = contactEmail
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  copied.value = true
  clearTimeout(timer)
  timer = setTimeout(() => (copied.value = false), 2000)
}

onBeforeUnmount(() => clearTimeout(timer))

const iconButton =
  'w-10 h-10 shrink-0 flex items-center justify-center rounded-lg text-lg text-neutral-300 hover:text-orange-400 hover:bg-white/10 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-400'
</script>

<template>
  <div class="flex items-center" role="group" aria-label="Contato">
    <a
      v-for="link in profiles"
      :key="link.label"
      :href="link.href"
      target="_blank"
      rel="noopener noreferrer"
      :class="iconButton"
      :aria-label="`${link.label} (abre em nova aba)`"
      :title="link.label"
    >
      <i :class="link.icon" aria-hidden="true" />
    </a>

    <a
      :href="`mailto:${contactEmail}`"
      class="h-10 min-w-10 flex items-center justify-center gap-2 rounded-lg lg:px-3 text-neutral-300 hover:text-orange-400 hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-orange-400"
      :aria-label="`Enviar email para ${contactEmail}`"
      title="Enviar email"
    >
      <i class="bi bi-envelope text-lg" aria-hidden="true" />
      <span class="hidden lg:inline text-sm font-medium">{{ contactEmail }}</span>
    </a>

    <button type="button" :class="iconButton" aria-label="Copiar email" :title="copied ? 'Copiado!' : 'Copiar email'" @click="copyEmail">
      <i class="bi" :class="copied ? 'bi-check-lg text-orange-400' : 'bi-clipboard'" aria-hidden="true" />
    </button>
    <span class="sr-only" role="status">{{ copied ? 'Email copiado' : '' }}</span>
  </div>
</template>
