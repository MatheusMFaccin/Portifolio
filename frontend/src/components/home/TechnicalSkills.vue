<script setup>
import { ref } from 'vue'
import { techStackSection } from '../../data/homeData.js'
import { useProjectStore } from '../../stores/projectStore.js'
import { imageUrl } from '../../utils/imageUrl.js'

const store = useProjectStore()

const areas = [
  {
    name: 'Frontend',
    icon: 'bi-code-slash',
    accent: 'text-emerald-400',
    description: 'Criação de interfaces visuais responsivas e interativas, com foco em experiência do usuário e componentização moderna.',
  },
  {
    name: 'Backend',
    icon: 'bi-server',
    accent: 'text-blue-400',
    description: 'Desenvolvimento de APIs, lógica de negócio e integração de sistemas robustos, escaláveis e seguros.',
  },
  {
    name: 'Machine Learning',
    icon: 'bi-cpu',
    accent: 'text-orange-400',
    description: 'Modelagem preditiva, redes neurais e análise de dados para extrair insights e automatizar decisões inteligentes.',
  },
  {
    name: 'DevOps',
    icon: 'bi-hdd-rack',
    accent: 'text-sky-400',
    description: 'Automação de infraestrutura, containerização, orquestração e deploy contínuo para ambientes reproduzíveis.',
  },
  {
    name: 'Banco de Dados',
    icon: 'bi-database',
    accent: 'text-cyan-400',
    description: 'Modelagem, otimização e gerenciamento de dados relacionais para aplicações de alto desempenho e confiabilidade.',
  },
].map((area, index) => ({
  ...area,
  panelId: `skill-panel-${index}`,
  skills: store.skills.filter((skill) => skill.category === area.name),
}))

// Uma tecnologia aberta por vez; começa com uma aberta para mostrar que há detalhes.
const selected = ref(store.skills.find((skill) => skill.name === 'Python') ?? null)

function toggle(skill) {
  selected.value = selected.value?.name === skill.name ? null : skill
}
</script>

<template>
  <section id="tecnologias" class="relative py-20 bg-gray-900/50">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="text-center mx-auto max-w-2xl mb-12">
        <span class="inline-block text-xs font-semibold tracking-[0.2em] uppercase text-cyan-400 mb-3">
          {{ techStackSection.badge }}
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-4">
          {{ techStackSection.title }}
        </h2>
        <p class="text-gray-400 text-sm leading-relaxed">
          {{ techStackSection.description }}
        </p>
      </div>

      <div class="divide-y divide-white/10">
        <div
          v-for="area in areas"
          :key="area.name"
          class="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 py-8"
        >
          <div class="lg:col-span-4">
            <h3 class="flex items-center gap-2.5 text-lg font-semibold text-white mb-2">
              <i class="bi" :class="[area.icon, area.accent]" aria-hidden="true" />
              {{ area.name }}
            </h3>
            <p class="text-sm text-gray-400 leading-relaxed">{{ area.description }}</p>
          </div>

          <div class="lg:col-span-8 min-w-0">
            <ul class="flex flex-wrap gap-x-2 gap-y-4 sm:gap-x-4">
              <li v-for="skill in area.skills" :key="skill.name">
                <button
                  type="button"
                  class="group w-24 flex flex-col items-center gap-2 py-2 rounded-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                  :aria-expanded="selected?.name === skill.name"
                  :aria-controls="area.panelId"
                  @click="toggle(skill)"
                >
                  <span
                    class="w-14 h-14 rounded-full bg-slate-100 flex items-center justify-center ring-2 ring-offset-4 ring-offset-gray-950 transition duration-200 motion-safe:group-hover:-translate-y-0.5"
                    :class="selected?.name === skill.name
                      ? 'ring-cyan-400 shadow-lg shadow-cyan-500/40'
                      : 'ring-transparent group-hover:shadow-lg group-hover:shadow-cyan-500/30'"
                  >
                    <img
                      :src="imageUrl(store.TECH_ICONS[skill.name])"
                      alt=""
                      class="w-8 h-8 object-contain"
                      loading="lazy"
                    />
                  </span>
                  <span
                    class="text-xs font-medium transition-colors"
                    :class="selected?.name === skill.name ? 'text-white' : 'text-gray-400 group-hover:text-white'"
                  >
                    {{ skill.name }}
                  </span>
                </button>
              </li>
            </ul>

            <div :id="area.panelId" aria-live="polite">
              <div
                v-if="selected?.category === area.name"
                :key="selected.name"
                class="skill-detail mt-5 rounded-2xl border border-white/10 bg-white/5 p-5"
              >
                <div class="flex items-baseline justify-between gap-4 mb-2">
                  <h4 class="text-base font-semibold text-white">{{ selected.name }}</h4>
                  <span class="text-sm font-semibold text-cyan-400 tabular-nums">
                    <span class="sr-only">Nível: </span>{{ selected.level }}%
                  </span>
                </div>
                <div class="h-1.5 rounded-full bg-white/10 overflow-hidden mb-3" aria-hidden="true">
                  <div
                    class="h-full rounded-full bg-gradient-to-r from-cyan-400 to-blue-500"
                    :style="{ width: selected.level + '%' }"
                  />
                </div>
                <p class="text-sm text-gray-300 leading-relaxed">{{ selected.description }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .skill-detail {
    animation: skill-detail-in 0.2s ease-out;
  }
}
@keyframes skill-detail-in {
  from { opacity: 0; transform: translateY(-4px); }
}
</style>
