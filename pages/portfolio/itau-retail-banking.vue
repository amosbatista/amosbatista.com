<script setup lang="ts">
const base = '/images/portfolio/itau/'
const screenshots = [
  { file: 'home-1.png', width: 796, height: 710, title: 'Authenticated banking home', alt: 'Itaú internet banking homepage with the account balance and credit card components embedded in the existing navigation.', caption: 'The modernized modules coexist with the rest of the legacy banking homepage.' },
  { file: 'detalhe-saldo.png', width: 531, height: 192, title: 'Account balance and statement', alt: 'Account balance panel with recent transactions, future transactions and a link to the statement.', caption: 'Recent account activity and the current balance in a single component.' },
  { file: 'detalhe-lançamentos.png', width: 530, height: 189, title: 'Empty future transactions state', alt: 'Future transactions tab displaying a message indicating there are no future transactions.', caption: 'An explicit empty state preserves the business rules of the existing experience.' },
  { file: 'detalhe-cartoes.png', width: 527, height: 200, title: 'Credit card overview', alt: 'Credit card panel showing available limit, invoice due date, invoice amount and status.', caption: 'A consolidated overview of credit cards with access to invoices.' },
]
const unavailable = ref<string[]>([])
const markUnavailable = (file: string) => { if (!unavailable.value.includes(file)) unavailable.value.push(file) }
const stack = ['Angular 6', 'NgRx', 'Web Components', 'AWS Lambda', 'Amazon DynamoDB', 'Java', 'Mainframe', 'Datadog', 'WCAG 2.0 AA']
const challenges = [
  ['Legacy coexistence', 'Introduce independently developed modules into the existing Java-based application without replacing the entire banking platform.'],
  ['Business rule parity', 'Preserve the behavior and validation rules of the original modules, including unavailable balances, empty transaction lists and failed API requests.'],
  ['Design and accessibility', 'Adopt Itaú’s new design system and resolve accessibility issues against WCAG 2.0 Level AA.'],
  ['Controlled release', 'Roll out changes to selected customer cohorts and observe their behavior before expanding availability.'],
]
useHead({ htmlAttrs: { lang: 'en' } })
useSeoMeta({
  title: 'Itaú Retail Internet Banking Modernization | Amós Batista',
  description: 'A full-stack banking modernization case study: incremental migration of account balance and credit card experiences serving more than 10 million retail customers.',
  ogTitle: 'Itaú Retail Internet Banking Modernization | Amós Batista',
  ogDescription: 'Incremental migration, accessible Web Components and serverless banking services at scale.',
  ogType: 'article',
  ogUrl: 'https://amosbatista.com/portfolio/itau-retail-banking',
  twitterCard: 'summary',
})
</script>

<template>
  <div class="case-page">
    <a class="skip-link" href="#case-content">Skip to content</a>
    <header class="case-header shell">
      <NuxtLink to="/development" class="back-link">← Professional experience</NuxtLink>
      <NuxtLink to="/" class="wordmark">amosbatista.com</NuxtLink>
    </header>
    <main id="case-content" class="shell">
      <section class="hero" aria-labelledby="case-title">
        <div>
          <p class="eyebrow">Engineering case study · Banking</p>
          <h1 id="case-title">Itaú<span>.</span><br>Retail Internet Banking Modernization</h1>
          <p class="lead">Modernizing a critical banking experience through incremental migration, accessible Web Components and resilient backend services.</p>
          <dl class="metadata">
            <div><dt>Role</dt><dd>Full-stack developer</dd></div>
            <div><dt>Period</dt><dd>Feb – Dec 2022</dd></div>
            <div><dt>Client</dt><dd>Itaú Unibanco</dd></div>
          </dl>
        </div>
        <figure class="hero-image">
          <a v-if="!unavailable.includes(screenshots[0].file)" :href="base + screenshots[0].file" target="_blank" rel="noopener" aria-label="Open banking homepage screenshot in a new tab">
            <img :src="base + screenshots[0].file" :width="screenshots[0].width" :height="screenshots[0].height" :alt="screenshots[0].alt" @error="markUnavailable(screenshots[0].file)">
          </a>
          <div v-else class="image-placeholder">Banking homepage screenshot unavailable.</div>
          <figcaption>{{ screenshots[0].caption }}</figcaption>
        </figure>
      </section>
      <div class="impact-strip" aria-label="Project outcomes">
        <div><strong>10M+</strong><span>Retail customers reached</span></div>
        <div><strong>WCAG 2.0 AA</strong><span>Accessibility compliance</span></div>
        <div><strong>2 modules</strong><span>Initial modernization scope</span></div>
      </div>

      <nav class="section-nav" aria-label="Case study sections">
        <a href="#context">Context</a><a href="#architecture">Architecture</a><a href="#interface">Interface</a><a href="#delivery">Delivery</a><a href="#results">Results</a>
      </nav>

      <section id="context" class="section">
        <h2>The challenge</h2>
        <div class="intro-grid">
          <p>Itaú’s authenticated retail internet banking platform was built on a legacy Java system. A full replacement would have required migrating a complex, established banking experience at once. The project instead adopted a gradual modernization strategy, allowing new and legacy functionality to operate side by side.</p>
          <div class="callout"><h3>Start where it matters</h3><p>Heatmap analysis identified account balance and credit card information as high-interest areas for customers. These two modules became the first targets for migration.</p></div>
        </div>
        <div class="challenge-grid">
          <article v-for="item in challenges" :key="item[0]"><h3>{{ item[0] }}</h3><p>{{ item[1] }}</p></article>
        </div>
      </section>

      <section id="architecture" class="section">
        <h2>Technical architecture</h2>
        <p class="section-intro">The solution combined independently integrated front-end components with a serverless account-data service, reducing the need for direct mainframe queries while providing a contingency data source.</p>
        <figure class="architecture">
          <div class="diagram">
            <div class="legacy-box"><span class="diagram-label">Existing Java banking application</span><div class="module-grid"><div class="node modern"><strong>Account balance &amp; statement</strong><span>Web Component</span></div><div class="node modern"><strong>Credit cards</strong><span>Web Component</span></div></div><div class="node shared"><strong>Angular 6 + NgRx</strong><span>State, validation and API requests</span></div></div>
            <div class="connector"><span>Account data requests</span><b aria-hidden="true">↓</b></div>
            <div class="node service"><strong>AWS Lambda</strong><span>Balance and statement service</span></div>
            <div class="connector"><span>Read</span><b aria-hidden="true">↓</b></div>
            <div class="node datastore"><strong>Amazon DynamoDB</strong><span>Fast-access account data · contingency source</span></div>
            <div class="connector"><b aria-hidden="true">↑</b><span>Data synchronization</span></div>
            <div class="sync-row"><div class="node"><strong>Banking mainframe</strong><span>Source data</span></div><span class="sync-arrow" aria-hidden="true">→</span><div class="node"><strong>Worker</strong><span>Updates DynamoDB</span></div></div>
            <div class="monitor"><strong>Datadog</strong><span>Log analysis and monitoring throughout the process</span></div>
          </div>
          <figcaption>Conceptual architecture of the modernization and account-data flow. The diagram does not show internal endpoints or the credit card backend.</figcaption>
        </figure>
        <div class="technical-grid">
          <article><h3>Component-based migration</h3><p>Angular 6 Web Components integrated the new account balance and credit card experiences into the legacy Java application. NgRx managed application state and coordinated requests.</p></article>
          <article><h3>Serverless account data</h3><p>An AWS Lambda service queried Amazon DynamoDB for balance and statement information, helping relieve mainframe query load. A worker synchronized the data with the mainframe.</p></article>
          <article><h3>Observability</h3><p>Datadog supported log analysis across the modernization process, helping the team monitor behavior and investigate issues during the staged rollout.</p></article>
        </div>
        <ul class="stack" aria-label="Technologies and standards"><li v-for="tech in stack" :key="tech">{{ tech }}</li></ul>
      </section>

      <section id="interface" class="section">
        <h2>The new experience</h2>
        <p class="section-intro">The existing workflows were preserved while the selected modules adopted the bank’s new design system. The original Portuguese-language interface is shown below.</p>
        <div class="screenshots">
          <figure v-for="shot in screenshots.slice(1)" :key="shot.file" class="screenshot">
            <h3>{{ shot.title }}</h3>
            <a v-if="!unavailable.includes(shot.file)" :href="base + shot.file" target="_blank" rel="noopener" :aria-label="`Open ${shot.title} screenshot in a new tab`"><img :src="base + shot.file" :width="shot.width" :height="shot.height" :alt="shot.alt" loading="lazy" @error="markUnavailable(shot.file)"></a>
            <div v-else class="image-placeholder">Screenshot unavailable.</div>
            <figcaption>{{ shot.caption }}</figcaption>
          </figure>
        </div>
        <div class="callout accessibility"><h3>Accessibility built into the process</h3><p>Accessibility was a core requirement, not an afterthought. The team worked with specialized accessibility testers, including people with disabilities, to validate the experience and address issues. The delivered modules met WCAG 2.0 Level AA.</p></div>
      </section>

      <section id="delivery" class="section">
        <h2>Incremental delivery</h2>
        <p class="section-intro">The migration was designed to limit disruption and enable continuous evaluation as the new experience reached more customers.</p>
        <ol class="steps">
          <li><h3>Prioritize</h3><p>Use heatmap insights to select the first modules.</p></li>
          <li><h3>Build and validate</h3><p>Verify existing business rules, design system alignment and accessibility.</p></li>
          <li><h3>Release gradually</h3><p>Use controlled versions, A/B testing and selected customer cohorts.</p></li>
          <li><h3>Monitor and expand</h3><p>Analyze usage and logs as availability increases.</p></li>
        </ol>
        <h3 class="contribution-heading">My contributions</h3>
        <p>As a full-stack developer, I contributed to the implementation of the Angular Web Components and their integration with the existing Java application. My work also extended to the implementation of the AWS Lambda service and the DynamoDB data layer, supporting the new account balance and statement experience.</p>
      </section>

      <section id="results" class="section results">
        <h2>Results &amp; impact</h2>
        <p class="result-number">10M<span>+</span></p>
        <p class="result-lead">Retail banking customers reached by the modernized account balance and credit card modules.</p>
        <ul><li>One of Itaú’s early successful cases of incremental modernization and legacy coexistence.</li><li>The first successful case using the styling of the bank’s new design system, according to the project experience.</li><li>Accessibility aligned with WCAG 2.0 Level AA.</li></ul>
        <NuxtLink to="/development" class="return-link">← Back to professional experience</NuxtLink>
      </section>
    </main>
    <footer class="case-footer shell"><span>Amós Batista · Software engineering portfolio</span><a href="mailto:amos.silva@gmail.com">Get in touch</a></footer>
  </div>
</template>

<style scoped>
.case-page { --page-bg:#0b0b0e; --surface:#15151b; --surface-raised:#1b1b23; --text:#f5f2eb; --muted:#b8b6be; --line:#35343d; --accent:#ffb45d; --accent-secondary:#9ce3cf; min-height:100vh; background:radial-gradient(circle at 8% 2%,rgb(255 180 93 / 12%),transparent 27rem),radial-gradient(circle at 92% 15%,rgb(156 227 207 / 8%),transparent 24rem),var(--page-bg); color:var(--text); line-height:1.7; }
.case-page * { box-sizing:border-box; }
.shell { width:min(100% - 2rem, 74rem); margin-inline:auto; }
.case-page a { color:var(--text); text-underline-offset:.25em; }
.case-page a:hover { color:var(--accent); }
.case-page a:focus-visible { outline:3px solid var(--accent-secondary); outline-offset:5px; }
.skip-link { position:absolute; top:1rem; left:1rem; z-index:10; padding:.75rem 1rem; background:var(--surface); transform:translateY(-200%); }
.skip-link:focus { transform:none; }
.case-header,.case-footer { display:flex; justify-content:space-between; align-items:center; gap:1rem; min-height:5rem; font-size:.85rem; }
.wordmark { font-weight:800; text-decoration:none; }
.hero { display:grid; grid-template-columns:1.1fr 1fr; gap:clamp(1.5rem,4vw,4rem); align-items:center; padding:clamp(2rem,6vw,5rem) 0 2.5rem; }
.eyebrow { color:var(--accent-secondary); text-transform:uppercase; letter-spacing:.12em; font-weight:800; font-size:.75rem; margin:0 0 1rem; }
h1,h2,h3,p,figure { margin:0; }
h1 { font-size:clamp(2.1rem,4.6vw,4rem); line-height:1.06; font-weight:800; letter-spacing:-.045em; overflow-wrap:anywhere; }
h1 span,.result-number span { color:var(--accent); }
.lead { font-size:clamp(1rem,1.6vw,1.25rem); margin-top:1.5rem; color:var(--muted); }
.metadata { display:flex; flex-wrap:wrap; gap:1rem 2rem; margin:2rem 0 0; }
.metadata dt { color:var(--muted); font-size:.75rem; }
.metadata dd { margin:0; font-weight:700; font-size:.9rem; }
.hero-image { min-width:0; }
.hero-image a,.screenshot a { display:block; }
img { display:block; width:100%; height:auto; border:1px solid var(--line); border-radius:.5rem; }
figcaption { font-size:.82rem; color:var(--muted); margin-top:.75rem; line-height:1.55; }
.image-placeholder { display:grid; place-items:center; min-height:8rem; padding:1.5rem; border:1px dashed var(--line); border-radius:.5rem; color:var(--muted); text-align:center; background:var(--surface); }
.hero-image .image-placeholder { min-height:16rem; }
.impact-strip { display:grid; grid-template-columns:repeat(3,1fr); border-block:1px solid var(--line); padding:1.5rem 0; gap:1rem; }
.impact-strip div { display:flex; flex-direction:column; padding-inline:1rem; }
.impact-strip div+div { border-left:1px solid var(--line); }
.impact-strip strong { font-weight:800; font-size:clamp(1.4rem,3vw,2.35rem); color:var(--accent); line-height:1.2; }
.impact-strip span { color:var(--muted); font-size:.85rem; margin-top:.5rem; }
.section-nav { display:flex; flex-wrap:wrap; gap:1rem 1.75rem; padding:1.2rem 0; border-bottom:1px solid var(--line); }
.section-nav a { font-size:.9rem; text-decoration:none; }
.section { padding:clamp(2.5rem,6vw,5rem) 0; border-bottom:1px solid var(--line); scroll-margin-top:1rem; }
h2 { font-weight:800; letter-spacing:-.035em; font-size:clamp(2rem,4vw,3.25rem); line-height:1.15; margin-bottom:1.6rem; }
h3 { font-weight:800; font-size:1.15rem; line-height:1.35; margin-bottom:.65rem; }
.section p:not(.result-number) { color:var(--muted); max-width:74ch; }
.intro-grid { display:grid; grid-template-columns:1.25fr 1fr; gap:2rem; align-items:start; }
.callout { border-left:3px solid var(--accent); padding:1rem 1.25rem; background:var(--surface); }
.challenge-grid,.technical-grid { display:grid; grid-template-columns:repeat(2,1fr); gap:1px; background:var(--line); border:1px solid var(--line); margin-top:2rem; }
.challenge-grid article,.technical-grid article { background:var(--surface); padding:1.5rem; }
.technical-grid { grid-template-columns:repeat(3,1fr); }
.architecture { background:var(--surface); border:1px solid var(--line); padding:clamp(1rem,3vw,2rem); margin-top:1.75rem; border-radius:.75rem; }
.diagram { max-width:40rem; margin-inline:auto; font-size:.9rem; text-align:center; display:flex; flex-direction:column; align-items:stretch; }
.legacy-box { border:1px solid var(--line); border-radius:.5rem; padding:1rem; background:var(--page-bg); }
.diagram-label { color:var(--muted); display:block; font-size:.8rem; font-weight:700; margin-bottom:1rem; }
.module-grid { display:grid; grid-template-columns:1fr 1fr; gap:.75rem; }
.node { border:1px solid var(--line); border-radius:.45rem; background:var(--surface-raised); padding:.8rem; display:flex; flex-direction:column; justify-content:center; min-width:0; }
.node strong,.monitor strong { font-weight:800; line-height:1.3; }
.node span,.monitor span { color:var(--muted); font-size:.78rem; }
.node.modern,.node.service { border-color:var(--accent); }
.node.shared { margin-top:.75rem; }
.node.service,.node.datastore { width:min(100%,24rem); align-self:center; }
.node.datastore { border-color:var(--accent-secondary); }
.connector { display:flex; flex-direction:column; align-items:center; color:var(--muted); font-size:.75rem; padding:.25rem; line-height:1.3; }
.connector b,.sync-arrow { font-size:1.45rem; line-height:1.3; color:var(--accent-secondary); }
.sync-row { display:grid; grid-template-columns:1fr auto 1fr; gap:.5rem; align-items:center; }
.monitor { border:1px dashed var(--accent-secondary); margin-top:1rem; border-radius:.45rem; padding:.75rem; display:flex; flex-direction:column; }
.stack { list-style:none; padding:0; margin:1.5rem 0 0; display:flex; flex-wrap:wrap; gap:.5rem; }
.stack li { border:1px solid var(--line); border-radius:999px; padding:.3rem .75rem; font-size:.8rem; }
.screenshots { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:1.5rem; margin:1.75rem 0; }
.screenshot { background:var(--surface); padding:1.25rem; border:1px solid var(--line); border-radius:.5rem; }
.accessibility { border-left-color:var(--accent-secondary); }
.steps { list-style:none; counter-reset:step; display:grid; grid-template-columns:repeat(4,1fr); gap:1rem; padding:0; margin:1.75rem 0 2.5rem; }
.steps li { counter-increment:step; border-top:1px solid var(--accent); padding-top:1rem; }
.steps li::before { content:counter(step, decimal-leading-zero); display:block; color:var(--accent); font-weight:800; font-size:.9rem; margin-bottom:.75rem; }
.result-number { font-weight:800; font-size:clamp(4rem,12vw,8rem); line-height:1; letter-spacing:-.07em; margin-bottom:1rem; }
.result-lead { font-size:clamp(1.15rem,2vw,1.5rem); }
.results ul { color:var(--muted); padding-left:1.3rem; margin:1.5rem 0 2rem; }
.results li { margin-bottom:.7rem; }
.return-link { font-weight:700; }
.case-footer { color:var(--muted); }
@media(max-width:800px) { .hero,.intro-grid { grid-template-columns:1fr; } .hero-image { max-width:34rem; } .technical-grid,.steps { grid-template-columns:repeat(2,1fr); } }
@media(max-width:520px) { .case-header,.case-footer { flex-wrap:wrap; padding-block:1.25rem; } .hero { padding-top:1rem; } .impact-strip,.challenge-grid,.technical-grid,.screenshots,.steps { grid-template-columns:1fr; } .impact-strip div+div { border-left:none; border-top:1px solid var(--line); padding-top:1rem; } .module-grid { grid-template-columns:1fr; } .section-nav { gap:.75rem 1rem; } .sync-row { grid-template-columns:1fr; } .sync-arrow { transform:rotate(90deg); } }
@media(prefers-reduced-motion:reduce) { .case-page * { scroll-behavior:auto; } }
</style>
