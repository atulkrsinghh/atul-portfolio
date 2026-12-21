export const profile = {
  name: 'Atul Kumar Singh',
  role: 'Full-Stack Software Engineer',
  tagline: 'Frontend engineer who ships the backend too.',
  intro:
    'I build product UIs in React and Next.js, and the Node.js and Rails APIs, background jobs and integrations behind them. For 4+ years I have taken features from the first ticket to production across e-commerce, print-on-demand and analytics products, and I use AI to build faster, with fewer tokens.',
  location: 'India · Remote',
  email: 'atul.3q@gmail.com',
  linkedin: 'https://www.linkedin.com/in/atulkr-singh',
  github: 'https://github.com/atulkrsinghh',
  resume: '/Atul_Kumar_Singh_Resume.pdf',
}

export const stats = [
  { value: '4+', label: 'years building SaaS' },
  { value: '3', label: 'products shipped at EverBee' },
  { value: '20+', label: 'admin areas redesigned' },
  { value: 'FE + BE', label: 'React to Node.js & Rails, end to end' },
]

// kind: which side of the stack the work lives on — drives the project filter
export const projects = [
  {
    title: 'Seller onboarding',
    product: 'OpoShop · AI e-commerce platform',
    kind: ['frontend', 'backend'],
    summary:
      'The main sign-up funnel for new sellers. Three ways in (AI-generated store, Etsy import, Wix import) on desktop and mobile, with plan pricing, Stripe/PayPal payment, upsells and tax address capture.',
    stack: ['Next.js', 'Redux', 'Rails', 'Stripe', 'PayPal'],
  },
  {
    title: 'Two-way Etsy sync',
    product: 'OpoShop',
    kind: ['backend'],
    summary:
      'Product and image sync with Etsy on a schedule. Each run is tracked as a Sidekiq job, stuck runs recover on their own, and a one-off worker restored missing images and videos for affected stores.',
    stack: ['Ruby on Rails', 'Sidekiq', 'PostgreSQL', 'Etsy API'],
  },
  {
    title: 'Admin dashboard redesign',
    product: 'OpoShop',
    kind: ['frontend'],
    summary:
      'Led the redesign across 20+ areas: product editor, bulk actions, SEO, Meta Ads, app market, domains, payments, tax, shipping and billing.',
    stack: ['React', 'Next.js', 'Material UI', 'styled-components'],
  },
  {
    title: 'Storefront themes & builder',
    product: 'OpoShop',
    kind: ['frontend', 'backend'],
    summary:
      'Animated layouts, product page, cart, collections, color swatches, trust badges and automatic font-color contrast. ETag caching on the server-rendered storefronts, and mobile/Safari fixes across buyer sites.',
    stack: ['React', 'EJS', 'Rails', 'HTTP caching'],
  },
  {
    title: '3D product editor',
    product: 'EverBee Print · print-on-demand',
    kind: ['frontend', '3d'],
    summary:
      'Canvas editor features (multi-image upload, alignment guides, shortcuts) and new product lines with 3D previews: 11oz/15oz mugs, ornaments, ceramic stars and tote bags. The mug in the hero is a nod to this one.',
    stack: ['React', 'Pixi.js', 'Three.js', 'WebGL'],
  },
  {
    title: 'Sample-order flow',
    product: 'EverBee Print',
    kind: ['frontend', 'backend'],
    summary:
      'End to end: order creation, shipping details, payment and fulfillment, plus order details and cancellation.',
    stack: ['React', 'Node.js', 'REST APIs', 'Payments'],
  },
  {
    title: 'Trademark Monitor & Rank Tracker',
    product: 'EverBee Research · Chrome extension + web app',
    kind: ['frontend'],
    summary:
      'Two flagship features for Etsy sellers, built on both the web app and the Chrome extension, along with extension onboarding, plan upgrades and a shared React UI library.',
    stack: ['React', 'Chrome Extensions', 'Next.js'],
  },
  {
    title: 'OpoShop MCP, live on ChatGPT and Claude',
    product: 'OpoShop MCP server · AI commerce',
    kind: ['backend', 'ai'],
    summary:
      'Took the OpoShop MCP server live on ChatGPT and in Claude’s Connectors Directory, so sellers run their store from a chat: products, orders, discounts, email campaigns, analytics and tax. Built the store-settings, Stripe Tax registration and marketing-consent tools, with OAuth Connect for sign-in.',
    stack: ['Python', 'FastMCP', 'OAuth', 'Open API', 'ChatGPT', 'Claude'],
  },
]

export const experience = [
  {
    company: 'EverBee',
    role: 'Software Engineer (Full-Stack)',
    period: 'Apr 2023 — Present',
    place: 'Remote',
    points: [
      'Full-stack across three products: an AI e-commerce platform, a print-on-demand design tool, and an Etsy analytics web app + Chrome extension.',
      'Owned onboarding, Etsy sync, billing and storefront themes end to end.',
      'Core code reviewer: reusable components, React performance and consistent styling. Ran sprint release merges.',
    ],
  },
  {
    company: 'In Time Tec',
    role: 'Junior Software Engineer (Frontend)',
    period: 'Feb 2022 — Mar 2023',
    place: 'Jaipur',
    points: [
      'Frontend of an inventory management system for HP Sales & Marketing.',
      'Large AG Grid screens with sorting, filtering, custom cell renderers and inline editing.',
      'Reusable components on the HP Design System with styled-components.',
    ],
  },
  {
    company: 'The Sparks Foundation',
    role: 'Web Development Intern',
    period: 'Jul 2021 — Feb 2022',
    place: 'Remote',
    points: ['Built user interfaces with React, HTML5 and CSS3.'],
  },
]

export const skillGroups = {
  frontend: {
    label: 'Frontend',
    color: '#3b6fe0',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Redux', 'Material UI', 'Tailwind CSS', 'styled-components', 'Formik', 'AG Grid', 'Chrome Extensions', 'HTML5', 'CSS3'],
  },
  backend: {
    label: 'Backend',
    color: '#d0612f',
    items: ['Node.js', 'Express', 'Ruby on Rails', 'Sidekiq', 'PostgreSQL', 'REST APIs', 'GraphQL', 'Python', 'FastAPI', 'MCP', 'EJS'],
  },
  graphics: {
    label: '3D & Canvas',
    color: '#2f9e6e',
    items: ['Three.js', 'React Three Fiber', 'WebGL', 'Pixi.js'],
  },
  ai: {
    label: 'AI tooling',
    color: '#c2417a',
    items: ['Claude Code', 'Agent skills', 'Context engineering', 'Playwright', 'ChatGPT Apps'],
  },
  integrations: {
    label: 'Integrations & tools',
    color: '#8a5cd6',
    items: ['Stripe', 'PayPal', 'Etsy API', 'Wix', 'Meta Ads', 'Amplitude', 'Sentry', 'Git', 'Jira'],
  },
}

export const principles = [
  { title: 'Reuse before rewrite', text: 'Shared components and helpers over copy-paste. Most of my review comments are about this.' },
  { title: 'Fast by default', text: 'Memoize what re-renders, cache what the server renders, and batch what touches many rows.' },
  { title: 'Safe with live data', text: 'Migrations and backfills on multi-tenant production data run in batched workers, never inline.' },
  { title: 'Simple for users', text: 'Mobile and Safari count. Loading, empty and error states are part of the feature.' },
]

export const aiPractices = [
  {
    title: 'Token-lean by default',
    text: 'Project context files (CLAUDE.md / AGENTS.md) and scoped rules give the agent what it needs up front, so it doesn’t explore the codebase again on every task.',
  },
  {
    title: 'Knowledge graph over file dumps',
    text: 'graphify turns a codebase into a queryable graph, so architecture questions are answered from the graph, not by reading dozens of files.',
  },
  {
    title: 'Minimal-diff discipline',
    text: 'The ponytail plugin keeps changes to the smallest working diff: reuse first, no speculative code. Faster reviews, fewer bugs, fewer tokens.',
  },
]

// My ticket-to-QA workflow, built as agent skills that hand off to each other
export const aiPipeline = [
  {
    step: 'Develop',
    skill: 'dev-ticket',
    text: 'Takes a bug or feature description, finds the relevant code, proposes the root cause and fix, waits for approval, then implements, lints and tests.',
  },
  {
    step: 'Review',
    skill: 'code-review',
    text: 'Reviews the diff for bugs, logic, security and style. Fixes Critical/High findings automatically and reports the rest.',
  },
  {
    step: 'QA',
    skill: 'qa-ticket · qa-open-api',
    text: 'Reads the Jira ticket and reproduces the steps in a headless browser (Playwright) on local, staging or production, or tests Open API endpoints with curl. Posts the result back to Jira.',
  },
  {
    step: 'Ship',
    skill: 'fix-ticket · fullstack-fix-ticket',
    text: 'The whole pipeline in one command: read ticket → implement → review → commit → move to QA → assign QA → comment a summary, across the Rails backend and the Next.js admin.',
  },
]
