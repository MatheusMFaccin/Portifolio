# Matheus Faccin — Portfólio

Portfólio pessoal interativo com visualização de projetos, habilidades técnicas e contato. Construído com **Vue 3 + Vite + Pinia + ECharts-GL + Tailwind CSS**, com deploy containerizado via Docker.

## Funcionalidades

- **Grafo interativo de projetos** — força-direcionado com nós de projetos e tecnologias, conexões por stack. Clique em qualquer nó para ver detalhes.
- **Habilidades técnicas** — visualização flip-card com gráfico radar (ECharts) e accordion de skills agrupadas por categoria com barras de proficiência.
- **Serviços** — cards de apresentação (Modelos Preditivos, Análise de Dados, Visão Computacional).
- **Circuito animado em WebGL** — fundo interativo com Three.js na seção Hero.
- **Seção de Contato** — links para GitHub, LinkedIn, Instagram e email com cópia direta.
- **Formulário de contato** — integração com API FastAPI + Resend para envio de mensagens.
- **Currículo para download** — PDF estático hospedado na aplicação.
- **Tema cyberpunk escuro** — paleta ciano/violeta, gradientes, efeitos de glow.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Vue 3 (Composition API, `<script setup>`) |
| Build | Vite 8 |
| Estado | Pinia |
| Roteamento | Vue Router |
| Gráficos | ECharts 6 + ECharts-GL |
| 3D | Three.js (circuit background) |
| Estilos | Tailwind CSS 4 |
| Backend (contato) | FastAPI (porta 8000) |
| Email | Resend API |
| Container | Docker (multi-stage: Node → Nginx) |

## Estrutura

```
portifolio2.0/
├── frontend/
│   ├── src/
│   │   ├── assets/          # Imagens, CSS base
│   │   ├── components/
│   │   │   ├── home/        # HeroSection, TechnicalSkills, ProjectsSection, etc.
│   │   │   └── ui/          # CyberButton, etc.
│   │   ├── data/
│   │   │   └── homeData.js  # Textos centralizados do portfólio
│   │   ├── router/
│   │   │   └── index.js     # Rotas (/ e /about)
│   │   ├── stores/
│   │   │   └── projectStore.js  # Dados estáticos + estado reativo
│   │   ├── views/
│   │   │   ├── HomeView.vue
│   │   │   └── AboutView.vue
│   │   ├── App.vue
│   │   ├── main.js
│   │   └── style.css
│   ├── public/
│   ├── .env.example
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── Dockerfile               # Multi-stage build
├── .gitignore
└── README.md
```

## Como rodar

### Desenvolvimento

```bash
cd frontend
npm install
npm run dev
```

Acesse `http://localhost:5173`. O Vite faz proxy de `/api` para `http://localhost:8000`.

### Produção (Docker)

```bash
docker build -t portifolio .
docker run -d -p 8081:80 portifolio
```

Acesse `http://localhost:8081`.

### Backend de contato

O formulário de contato espera uma API FastAPI em `/api/contact` que encaminhe emails via Resend. Configure a variável `VITE_API_TOKEN` e as credenciais da Resend conforme `.env.example`.

## Projetos listados

- **Forja Ignis** — Ecossistema de proteção para mulheres, com alerta silencioso e localização ao vivo para a rede de confiança (Flutter, FastAPI, PostgreSQL, Redis, Vue 3)
- **Categoriza Brasil** — Sistema de classificação de estabelecimentos alimentícios (Django, Bootstrap, PostgreSQL)
- **Sistema de Análise Preditiva de Homicídios** — Trabalho Final de Graduação (TFG): predição geoespacial 3D com alertas inteligentes (Vue 3, FastAPI, CesiumJS)
- **MoE Gating Network — USD/JPY Morphological Forecaster** — Deep Learning quantitativo para previsão OHLC (TensorFlow, Keras, MetaTrader5)
- **Sistema de Avaliação Online de Artigos** — Submissão e revisão de artigos acadêmicos (Django, PostgreSQL)

## Licença

Projeto pessoal — sinta-se à vontade para explorar e se inspirar.
