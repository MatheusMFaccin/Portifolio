<script setup>
</script>

<template>
  <div class="w-full min-h-screen bg-neutral-50 dark:bg-black flex flex-col items-center justify-center p-8 transition-colors duration-300">
    <div class="max-w-2xl w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-2xl p-8 shadow-sm">
      
      <router-link
        to="/"
        class="inline-flex items-center gap-2 text-sm font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white transition-colors mb-8"
      >
        <i class="bi bi-arrow-left"></i>
        Voltar
      </router-link>

      <h1 class="text-2xl font-bold text-neutral-900 dark:text-neutral-100 mb-6">
        Sobre Mim
      </h1>

      <div class="space-y-4 text-neutral-600 dark:text-neutral-400 leading-relaxed">
        <p>
          Desenvolvedor Full-Stack especializado em Python, Django e FastAPI,
          com atuação em Ciência de Dados, Machine Learning e infraestrutura DevOps.
          Crio plataformas completas — do banco de dados à interface — focadas
          em resolver problemas de negócio complexos com tecnologia de ponta.
        </p>

        <p>
          Este portfólio utiliza 
          <strong class="text-neutral-900 dark:text-neutral-200 font-medium">Vue 3</strong>,
          <strong class="text-neutral-900 dark:text-neutral-200 font-medium">ECharts-GL</strong>
          e <strong class="text-neutral-900 dark:text-neutral-200 font-medium">TailwindCSS</strong> para entregar 
          uma experiência interativa de visualização de dados geoespaciais.
        </p>
      </div>
    </div>
  </div>
</template>
