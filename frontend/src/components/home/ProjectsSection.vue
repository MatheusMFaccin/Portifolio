<script setup>
import { defineAsyncComponent, ref } from 'vue'
import { projectsSection } from '../../data/homeData.js'
import { useProjectStore } from '../../stores/projectStore.js'
import { imageUrl } from '../../utils/imageUrl.js'

// O grafo traz o ECharts inteiro: só carrega quando o visitante pede.
const ProjectGraph = defineAsyncComponent(() => import('../ProjectGraph.vue'))

const store = useProjectStore()

const viewModes = [
  { id: 'cards', label: 'Cards', icon: 'bi-view-stacked' },
  { id: 'graph', label: 'Grafo', icon: 'bi-diagram-3' },
]
const viewMode = ref('cards')
</script>

<template>
  <section id="projetos" class="relative py-20 bg-black/80">
    <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
      <div class="text-center mx-auto max-w-3xl mb-12">
        <span
          class="inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-3"
          :class="projectsSection.badgeColor"
        >
          {{ projectsSection.badge }}
        </span>
        <h2 class="text-3xl md:text-4xl font-bold text-white mb-6">
          {{ projectsSection.title }}
        </h2>

        <div
          role="group"
          aria-label="Modo de visualização dos projetos"
          class="inline-flex items-center bg-neutral-800/50 rounded-xl p-1 gap-1 border border-neutral-700/30"
        >
          <button
            v-for="mode in viewModes"
            :key="mode.id"
            type="button"
            class="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-orange-400"
            :class="viewMode === mode.id ? 'bg-neutral-700 text-orange-400' : 'text-neutral-400 hover:text-neutral-200'"
            :aria-pressed="viewMode === mode.id"
            @click="viewMode = mode.id"
          >
            <i class="bi" :class="mode.icon" aria-hidden="true" />
            {{ mode.label }}
          </button>
        </div>
      </div>

      <!-- Projetos em destaque: texto e imagem invertem de lado a cada item -->
      <div v-if="viewMode === 'cards'" class="space-y-20 lg:space-y-28">
        <article
          v-for="(project, index) in store.projects"
          :key="project.title"
          class="group grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center"
        >
          <div class="relative z-10 min-w-0" :class="index % 2 ? 'lg:order-2' : ''">
            <p
              v-if="project.badge"
              class="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 mb-3 text-xs font-semibold text-orange-300"
            >
              <i class="bi bi-mortarboard" aria-hidden="true" />
              {{ project.badge }}
            </p>
            <h3 class="text-2xl lg:text-3xl font-bold text-white leading-tight mb-5 break-words">
              {{ project.title }}
            </h3>

            <!-- No desktop, o painel avança sobre a imagem -->
            <p
              class="rounded-2xl border border-white/10 bg-neutral-900/90 backdrop-blur-md shadow-lg p-5 lg:p-7 mb-5 text-base text-neutral-200 leading-relaxed"
              :class="index % 2 ? 'lg:-ml-24' : 'lg:-mr-24'"
            >
              {{ project.description }}
            </p>

            <ul class="flex flex-wrap gap-2 mb-6" aria-label="Tecnologias utilizadas">
              <li
                v-for="tech in project.technologies"
                :key="tech"
                class="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1 pl-1 pr-3 text-xs font-medium text-neutral-200"
              >
                <span class="w-6 h-6 rounded-full bg-neutral-100 flex items-center justify-center shrink-0">
                  <img :src="imageUrl(store.TECH_ICONS[tech])" alt="" class="w-4 h-4 object-contain" loading="lazy" />
                </span>
                {{ tech }}
              </li>
            </ul>

            <a
              v-if="project.github_url"
              :href="project.github_url"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl border border-orange-500/30 bg-orange-500/10 text-sm font-semibold text-orange-300 hover:bg-orange-500/20 hover:border-orange-400/60 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              <i class="bi bi-github" aria-hidden="true" />
              {{ projectsSection.githubLabel }}
              <span class="sr-only">: {{ project.title }} (abre em nova aba)</span>
              <i class="bi bi-arrow-up-right text-xs" aria-hidden="true" />
            </a>
            <p v-else class="inline-flex items-center gap-2 text-sm text-neutral-400">
              <i class="bi bi-lock" aria-hidden="true" />
              {{ projectsSection.privateLabel }}
            </p>
          </div>

          <div
            v-if="project.screenshot"
            class="aspect-[4/3] rounded-2xl overflow-hidden bg-neutral-900 ring-8 ring-neutral-900 shadow-2xl transition-shadow duration-300 group-hover:shadow-orange-500/20"
            :class="index % 2 ? 'lg:order-1' : ''"
          >
            <img
              :src="project.screenshot"
              :alt="project.screenshot_alt"
              width="1360"
              height="1020"
              class="w-full h-full object-cover object-top"
              loading="lazy"
            />
          </div>

          <!-- Sem captura: painel claro, porque parte dos logos é azul-escura e sumiria no fundo -->
          <div
            v-else
            class="aspect-[4/3] rounded-2xl bg-gradient-to-br from-white to-neutral-200 ring-8 ring-neutral-900 shadow-2xl transition-shadow duration-300 group-hover:shadow-orange-500/20 flex items-center justify-center p-8"
            :class="index % 2 ? 'lg:order-1 lg:pr-20' : 'lg:pl-20'"
          >
            <img
              :src="imageUrl(store.PROJECTS_LOGOS[project.title])"
              :alt="`Logo do projeto ${project.title}`"
              class="max-w-full max-h-full object-contain"
              loading="lazy"
            />
          </div>
        </article>
      </div>

      <div v-else>
        <p class="text-neutral-400 text-sm leading-relaxed text-center max-w-3xl mx-auto mb-6">
          {{ projectsSection.graphDescription }}
        </p>
        <div class="rounded-xl overflow-hidden shadow-2xl border border-neutral-700/60 bg-neutral-900/60 h-[400px] sm:h-[500px] lg:h-[600px]">
          <ProjectGraph />
        </div>
      </div>
    </div>
  </section>
</template>
