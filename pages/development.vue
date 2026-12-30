<script setup lang="ts">
type Experience = {
  company: string
  project: string
  period: string
  details: string[]
  technologies: string[]
  caseStudy?: string
}

type SkillGroup = {
  title: string
  description: string
}

const experiences: Experience[] = [
  {
    company: 'AWS · Itaú',
    project: 'FinOps Agents',
    period: 'Janeiro 2026 — Setembro 2026',
    details: [
      'Gestão de oportunidades de recursos AWS para o Itaú, desenvolvida em React (Next).',
      'Envolvimento com o time de negócio para definição de processos com agentes de IA para rastreamento.',
    ],
    technologies: ['AWS', 'React', 'Next', 'Agentes de IA'],
  },
  {
    company: '20º Cartório',
    project: 'Delivery',
    period: 'Janeiro 2026 — Setembro 2026',
    details: [
      'Gestão de serviços e entregas, desenvolvida em Vue.',
      'Integração com pagamentos (Cielo) e delivery (Loggi e Borzo), em Node.js.',
    ],
    technologies: ['Vue', 'Node.js', 'Cielo', 'Loggi', 'Borzo'],
  },
  {
    company: 'Itaú',
    project: 'Modernização',
    period: 'Janeiro 2023 — Dezembro 2025',
    details: [
      'Análise de recursos de infraestrutura e depreciação de sistemas legados.',
      'Reconstrução do monitoramento nacional de agências e centrais bancárias em Angular e React.',
      'Manutenção do Design System do Itaú.',
    ],
    technologies: ['Angular', 'React', 'Design System'],
  },
  {
    company: 'Itaú',
    project: 'Home Pessoa Física',
    period: 'Fevereiro 2022 — Dezembro 2022',
    details: [
      'Refatoração, reestilização e implantação de acessibilidade na home page logada, usando Angular.',
      'Uso de Web Components para convivência com o sistema legado.',
    ],
    technologies: ['Angular', 'Web Components', 'NgRx', 'AWS Lambda', 'DynamoDB', 'Acessibilidade'],
    caseStudy: '/portfolio/itau-retail-banking',
  },
  {
    company: 'Safra Bank',
    project: 'AgZero',
    period: 'Janeiro 2019 — Janeiro 2022',
    details: [
      'Aplicativo de carteira digital criado em Angular e Cordova.',
      'Desenvolvimento da jornada de cadastro, home page e cartões.',
      'Segurança e controle de acessos por biometria (IDWall), em C# e Node.js.',
    ],
    technologies: ['Angular', 'Cordova', 'C#', 'Node.js', 'IDWall'],
  },
  {
    company: 'Catho Online',
    project: 'Busca Vagas',
    period: 'Novembro 2017 — Fevereiro 2019',
    details: [
      'Refatoração da pesquisa de vagas em React.',
      'Criação de BFF para Busca Vagas em Ruby.',
    ],
    technologies: ['React', 'Ruby', 'BFF'],
  },
]

const skills: SkillGroup[] = [
  {
    title: 'IA',
    description: 'Harness Engineering, gestão de automação com Agents, Workflow e Hooks. Experiência em DevIn, ChatGPT e lara.',
  },
  {
    title: 'AWS',
    description: 'Lambda, CodePipeline, Redis, API Gateway e CloudWatch.',
  },
  {
    title: 'Backend',
    description: 'Ruby, C, JavaScript (Nuxt), PHP, autenticação OAuth 2.0 e API REST.',
  },
  {
    title: 'Gestão de sites',
    description: 'Domínio, Analytics, análise de performance e SEO.',
  },
  {
    title: 'Jogos e interativos',
    description: 'Unity, Highcharts, Canvas, SVG e Tonels.',
  },
  {
    title: 'Gerenciamento',
    description: 'Experiência em Scrum e Kanban.',
  },
  {
    title: 'Idiomas',
    description: 'Inglês fluente e espanhol básico.',
  },
]

const education = [
  {
    course: 'AWS Certified Solutions Architect — Associate',
    institution: 'Alura',
    period: '2026 · em andamento',
  },
  {
    course: 'Design Thinking',
    institution: 'Catho Formation',
    period: '2018',
  },
  {
    course: 'Agile Bootcamp',
    institution: 'Udemy',
    period: '2018',
  },
  {
    course: 'Análise de Sistemas',
    institution: 'Uniradial',
    period: '2006 — 2008',
  },
]

const printResume = () => window.print()

useHead({
  htmlAttrs: {
    lang: 'pt-BR',
  },
})

useSeoMeta({
  title: 'Amós Batista · Desenvolvedor Full-stack',
  description: 'Currículo e experiência profissional de Amós Batista, desenvolvedor full-stack.',
  ogTitle: 'Amós Batista · Desenvolvedor Full-stack',
  ogDescription: 'Experiência, competências e formação de Amós Batista.',
  ogType: 'profile',
})
</script>

<template>
  <div class="resume-page">
    <a class="skip-link" href="#conteudo">Ir para o conteúdo</a>

    <header class="site-header" aria-label="Cabeçalho do currículo" id="topo">
      <NuxtLink class="back-link" to="/" aria-label="Voltar para a página inicial">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M19 12H5m7 7-7-7 7-7" />
        </svg>
        home
      </NuxtLink>
    </header>

    <main id="conteudo">
      <section class="page-title" aria-labelledby="resume-title">
        <div class="center-content">
            <div class="page-title-copy">
            <h1 id="resume-title">Amós<br />Batista<span aria-hidden="true">.</span></h1>
            <p class="role">Desenvolvedor Full-stack</p>
          </div>

          <div class="page-title-aside">
            <p class="ocultar">
              Desenvolvimento de produtos digitais, modernização de sistemas e
              experiências acessíveis para o setor financeiro e de serviços.
            </p>

            
          </div>
        </div>
        
      </section>

      <section id="experiencia" class="content-section experience-section" aria-labelledby="experience-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow ocultar">Trajetória</p>
            <h2 id="experience-title">Experiência</h2>
          </div>
        </div>

        <ol class="timeline">
          <li v-for="experience in experiences" :key="`${experience.company}-${experience.project}`" class="timeline-item">
            
            <article class="experience-card">
              <h3>{{ experience.project }} ({{ experience.company }})</h3>
              <p class="mobile-period">{{ experience.period }}</p>
              <ul class="experience-details">
                <li v-for="detail in experience.details" :key="detail">{{ detail }}</li>
              </ul>
              <ul class="technology-list" aria-label="Tecnologias e áreas relacionadas">
                <li v-for="technology in experience.technologies" :key="technology">{{ technology }}</li>
              </ul>
              <NuxtLink v-if="experience.caseStudy" :to="experience.caseStudy" class="case-study-link" lang="en">View case study <span aria-hidden="true">&rarr;</span></NuxtLink>
            </article>
          </li>
        </ol>
      </section>

      <section id="competencias" class="content-section" aria-labelledby="skills-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow ocultar">Ferramentas e práticas</p>
            <h2 id="skills-title">Demais competências</h2>
          </div>
        </div>

        <dl class="skills-grid">
          <div v-for="(skill, index) in skills" :key="skill.title" class="skill-card">
            <dt>{{ skill.title }}</dt>
            <dd>{{ skill.description }}</dd>
          </div>
        </dl>
      </section>

      <section id="contato" class="content-section education-section" aria-labelledby="education-title">
        <div class="section-heading">
          <div>
            <h2 id="education-title">Ensino</h2>
          </div>
        </div>

        <div class="education-content">
          <ul class="education-list">
            <li v-for="item in education" :key="item.course">
              <div>
                <h3>{{ item.course }}</h3>
                <p>{{ item.institution }}</p>
              </div>
              <p class="education-period">{{ item.period }}</p>
            </li>
          </ul>
        </div>
      </section>

      <section id="contato" class="content-section" aria-labelledby="experience-title">
        <div class="section-heading">
          <div>
            <p class="eyebrow ocultar">Trajetória</p>
            <h2 id="experience-title">Contato</h2>
          </div>
        </div>

    <div class="contato">
      <div class="contact-links" aria-label="Formas de contato">
        <a href="mailto:amos.silva@gmail.com">
          <span>E-mail</span>
          <strong>amos.silva@gmail.com</strong>
        </a>
        <a
          class="linkedin-contact-link"
          href="https://www.linkedin.com/in/amosbatista/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn de Amós Batista"
          title="LinkedIn"
        >
          <LinkedInIcon />
        </a>
      </div>

      <button class="print-button" type="button" @click="printResume">
        <svg aria-hidden="true" viewBox="0 0 24 24">
          <path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v7H6z" />
        </svg>
        Imprimir / salvar em PDF
      </button>
    </div>
    </section>
    </main>

    

    <footer class="resume-footer">
      <p>Amós Batista · Desenvolvedor Full-stack</p>
      <a href="#topo">Voltar ao topo ↑</a>
    </footer>
  </div>
</template>

<style scoped>
.case-study-link { display:inline-flex; gap:.5rem; align-items:center; color:var(--accent); margin-top:1.25rem; font-size:.9rem; font-weight:700; text-underline-offset:.25em; }
.case-study-link:hover { color:var(--accent-secondary); }
.resume-page {
  --page-bg: #0b0b0e;
  --surface: #15151b;
  --surface-raised: #1b1b23;
  --text: #f5f2eb;
  --muted: #b8b6be;
  --line: #35343d;
  --accent: #ffb45d;
  --accent-secondary: #9ce3cf;
  min-height: 100vh;
  overflow-x: hidden;
  color: var(--text);
  background:
    radial-gradient(circle at 8% 2%, rgb(255 180 93 / 12%), transparent 27rem),
    radial-gradient(circle at 92% 15%, rgb(156 227 207 / 8%), transparent 24rem),
    var(--page-bg);
}

.resume-page * {
  box-sizing: border-box;
}

.skip-link {
  position: fixed;
  z-index: 100;
  top: 0.75rem;
  left: 0.75rem;
  padding: 0.75rem 1rem;
  color: #111;
  background: var(--accent);
  border-radius: 0.35rem;
  font-weight: 800;
  transform: translateY(-160%);
}

.skip-link:focus {
  transform: translateY(0);
}

.site-header,
main,
.resume-footer {
  width: min(100% - 2rem, 74rem);
  margin-inline: auto;
}

.site-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 5rem;
  border-bottom: 1px solid var(--line);
}

.back-link,
.resume-footer a {
  color: var(--text);
  text-decoration: none;
}

.back-link {
  display: inline-flex;
  gap: 0.65rem;
  align-items: center;
  font-weight: 800;
}

.back-link svg,
.print-button svg {
  width: 1.2rem;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}



.page-title {
  padding: 15px 0;
  display: flex;
  align-items: center;
  justify-content: center;

  .center-content {
    max-width: 80vw;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-direction: column;
  }
}

.eyebrow {
  margin: 0 0 1rem;
  color: var(--accent-secondary);
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.page-title h1 {
  max-width: 10ch;
  margin: 0;
  font-size: 5vw;
  font-weight: 800;
  line-height: 0.78;
  letter-spacing: -0.075em;
}

.page-title h1 span {
  color: var(--accent);
}

.role {
  margin: 0 0 10px; 
  color: var(--muted);
  font-size: 80%;
}

.page-title-aside > p {
  margin: 0;
  color: var(--muted);
  font-size: 1.05rem;
  line-height: 1.75;
}

.contact-links {
  display: flex;
  justify-content: space-between;
  margin-top: 2rem;
  border-top: 1px solid var(--line);
}

.contact-links a {
  display: grid;
  gap: 0.25rem;
  padding-block: 1rem;
  color: var(--text);
  text-decoration: none;
  border-bottom: 1px solid var(--line);
}

.contact-links span {
  color: var(--muted);
  font-size: 0.72rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.contact-links strong {
  overflow-wrap: anywhere;
  font-size: 0.9rem;
}

.contact-links a:hover strong {
  color: var(--accent);
}

.contact-links .linkedin-contact-link {
  display: inline-flex;
  width: fit-content;
  padding-right: 1rem;
  color: var(--text);
}

.linkedin-contact-link:hover {
  color: var(--accent);
}

.print-button {
  display: inline-flex;
  gap: 0.65rem;
  align-items: center;
  margin-top: 1.5rem;
  padding: 0.8rem 1rem;
  color: var(--text);
  background: transparent;
  border: 1px solid var(--line);
  border-radius: 999px;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 800;
  cursor: pointer;
}

.print-button:hover {
  color: #111;
  background: var(--accent);
  border-color: var(--accent);
}

.content-section {
  scroll-margin-top: 1rem;
}

.section-heading {
  display: grid;
  grid-template-columns: 6rem 1fr;
  gap: 1.5rem;
  align-items: start;
  margin: 45px 0 10px;
}

.section-number {
  margin: 0;
  color: var(--accent);
  font-size: 0.85rem;
  font-weight: 800;
}

.section-heading h2 {
  margin: 0;
  font-size: 3vw;
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.055em;
}

.timeline {
  margin: 0;
  padding: 0;
  list-style: none;
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
}

.timeline-item {
  display: grid;
  margin: 0 10px 0;
  width: 300px;
}

.timeline-period {
  margin: 1.75rem 0 0;
  color: var(--muted);
  font-size: 0.75rem;
  line-height: 1.5;
  text-align: right;
}

.timeline-marker {
  position: relative;
  min-height: 100%;
}

.timeline-marker::before {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 50%;
  width: 1px;
  content: '';
  background: var(--line);
}

.timeline-marker::after {
  position: absolute;
  top: 2rem;
  left: 50%;
  width: 0.65rem;
  height: 0.65rem;
  content: '';
  background: var(--page-bg);
  border: 2px solid var(--accent);
  border-radius: 50%;
  transform: translateX(-50%);
}

.experience-card {
  margin-bottom: 10px;
  padding: clamp(1.5rem, 4vw, 2.5rem);  
  border: 1px solid var(--line);
  border-radius: 0.45rem;
  transition: transform 180ms ease, border-color 180ms ease;
}
.company {
  margin: 0 0 0.5rem;
  color: var(--accent-secondary);
  font-size: 0.78rem;
  font-weight: 800;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.experience-card h3,
.education-list h3 {
  margin: 0;
  font-size: 2vw;
  font-weight: 800;
  line-height: 1.15;
}

.mobile-period {
  display: none;
}

.experience-details {
  display: grid;
  gap: 0.65rem;
  max-width: 48rem;
  margin: 1.5rem 0 0;
  padding: 0;
  color: var(--muted);
  line-height: 1.65;
  list-style: none;
}

.experience-details li {
  font-size: 75%;
  position: relative;
  padding-left: 1rem;
}

.experience-details li::before {
  position: absolute;
  top: 0.72em;
  left: 0;
  width: 0.3rem;
  height: 0.3rem;
  content: '';
  background: var(--accent);
  border-radius: 50%;
}

.technology-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 1.75rem 0 0;
  padding: 0;
  list-style: none;
}

.technology-list li {
  padding: 0.4rem 0.7rem;
  color: var(--text);
  background: rgb(255 255 255 / 4%);
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 0.72rem;
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 1px;
  margin: 0;
  overflow: hidden;
}

.skill-card {
  min-height: 7rem;
  padding: clamp(1.5rem, 4vw, 2.5rem);

      display: flex;
    flex-direction: row;
    justify-content: space-between;
    align-content: center;
    align-items: center;
}

.skill-card > span {
  display: block;
  margin-bottom: 2.5rem;
  color: var(--accent);
  font-size: 0.7rem;
  font-weight: 800;
}

.skill-card dt {
  margin-right: 0.8rem;
  font-size: 1.25rem;
  font-weight: 800;
}

.skill-card dd {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
}

.education-list {
  margin: 0;
  padding: 0;
  list-style: none;
  border-top: 1px solid var(--line);
  max-width: 75%;
}

.education-list li {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  gap: 2rem;
  align-items: start;
  padding-block: 2rem;
  border-bottom: 1px solid var(--line);
}

.education-list h3 {
  font-size: clamp(1.15rem, 2.5vw, 1.6rem);
}

.education-list p {
  margin: 0.5rem 0 0;
  color: var(--muted);
}

.education-period {
  margin-top: 0.2rem !important;
  font-size: 0.82rem;
  text-align: right;
}

.resume-footer {
  display: flex;
  justify-content: space-between;
  padding-block: 2rem;
  color: var(--muted);
  border-top: 1px solid var(--line);
  font-size: 0.8rem;
}

.resume-footer p {
  margin: 0;
}

a:focus-visible,
button:focus-visible {
  outline: 3px solid var(--accent-secondary);
  outline-offset: 4px;
}

@media (max-width: 760px) {
  .site-header {
    flex-wrap: wrap;
    gap: 1.25rem;
    padding-block: 1.25rem;
  }



  .page-title {
    grid-template-columns: 1fr;
    gap: 4rem;
    min-height: auto;
  }

  .page-title h1 {
    font-size: clamp(4.2rem, 23vw, 7rem);
  }

  .section-heading {
    grid-template-columns: 2.5rem 1fr;
    gap: 0.75rem;
  }

  .timeline-item {
    display: block;
  }

  .timeline-period,
  .timeline-marker {
    display: none;
  }

  .mobile-period {
    display: block;
    margin: 0.75rem 0 0;
    color: var(--muted);
    font-size: 0.75rem;
  }

  .experience-card {
    margin-bottom: 1rem;
  }

  .skills-grid {
    grid-template-columns: 1fr;
  }

  .skill-card {
    min-height: 0;
  }

  .education-list li {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }

  .education-period {
    text-align: left;
  }

  .resume-footer {
    gap: 1rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .resume-page *,
  .resume-page *::before,
  .resume-page *::after {
    scroll-behavior: auto !important;
    transition-duration: 0.01ms !important;
  }
}

@media print {
  :global(body) {
    color: #111 !important;
    background: #fff !important;
  }

  .resume-page {
    --page-bg: #fff;
    --surface: #fff;
    --surface-raised: #fff;
    --text: #111;
    --muted: #444;
    --line: #bbb;
    --accent: #7a3c00;
    --accent-secondary: #075e50;
    color: #111;
    background: #fff;
  }

  .site-header,
  main,
  .resume-footer {
    width: 100%;
  }

  .site-header,
  .print-button,
  .resume-footer,
  .technology-list {
    display: none;
  }

  .page-title {
    grid-template-columns: 1.3fr 1fr;
    min-height: auto;
    padding-block: 0 2rem;
  }

  .page-title h1 {
    font-size: 4rem;
  }

  .page-title-aside > p {
    font-size: 0.9rem;
  }

  .contact-links {
    margin-top: 1rem;
  }

  .contact-links a {
    padding-block: 0.5rem;
  }

  .content-section {
    padding-block: 2rem;
  }

  .section-heading {
    margin-bottom: 10px;
  }

  .section-heading h2 {
    font-size: 2.25rem;
  }

  .timeline-item {
    grid-template-columns: 8rem 1rem minmax(0, 1fr);
    column-gap: 0.75rem;
    break-inside: avoid;
  }

  .experience-card {
    margin-bottom: 0.5rem;
    padding: 1rem 1.25rem;
    border: 1px solid var(--line);
    break-inside: avoid;
  }

  .experience-card h3 {
    font-size: 1.25rem;
  }

  .experience-details {
    gap: 0.25rem;
    margin-top: 0.75rem;
    font-size: 0.78rem;
    line-height: 1.4;
  }

  .skills-grid {
    grid-template-columns: repeat(2, 1fr);
  }

  .skill-card {
    min-height: 0;
    padding: 1rem;
    break-inside: avoid;
  }

  .skill-card > span {
    margin-bottom: 0.75rem;
  }

  .skill-card dd,
  .education-list p {
    font-size: 0.8rem;
  }

  
  .education-list li {
    padding-block: 0.8rem;
    break-inside: avoid;
  }

  
}
.education-section{

    .education-content {
      display: flex;
      justify-content: center;
      margin-top: 40px;
    }
  }

  .contato {
    width: 75%;
    margin: 20px 0;
  }
.ocultar{
    display: none;
  }
</style>
