/**
 * The evidence file: every exhibit on the front page and its full case file.
 * Single source for the homepage exhibit list and /case-files/[slug].
 *
 * Facts only, drawn from Rishi's résumé (the single source of truth): no invented
 * metrics, users or outcomes, no client names, tenant counts or code counts. The
 * paper writes about "the subject" and "Rishi" in the third person and never uses a
 * pronoun. Client systems carry no screenshots (see PROJECT-IMAGES.md): their frame
 * shows a redacted evidence card.
 *
 * `featured` exhibits fill the front page; the rest are listed under "Also on file"
 * and keep their case files.
 */
export type CaseBlock = { p: string } | { quote: string }

export interface Exhibit {
  slug: string
  letter: string
  /** Shown as a full exhibit on the front page. Otherwise listed under "Also on file". */
  featured?: boolean
  client: string
  /** "recovered from …" line under the print. */
  source: string
  title: string
  summary: string
  tags: string[]
  year: string
  /** A real, approved capture under /public. Without one the frame shows `redacted`. */
  image?: { src: string, alt: string }
  /** Why there is no capture, and one line on what the system is. */
  redacted?: { reason: string, line: string }
  file: {
    seoTitle: string
    seoDescription: string
    kicker: string
    headline: string
    lead: string
    filed: string
    caption: string
    body: CaseBlock[]
    specs: [string, string][]
    related: string[]
    visit?: { href: string, label: string }
  }
}

export const exhibits: Exhibit[] = [
  {
    slug: 'jemero',
    letter: 'A',
    featured: true,
    client: 'Personal · Jemero',
    source: 'jemero.com — sample data',
    title: 'Jemero',
    summary: 'A multi-tenant SaaS CRM where custom objects and fields are data, not code: a metadata model on PostgreSQL, real-time co-editing, email and calendar sync, workflow automation and a public API with webhooks. Personal project, pre-launch.',
    tags: ['Nuxt 4', 'Vue 3', 'Hono', 'Drizzle', 'PostgreSQL', 'Yjs'],
    year: 'Pre-launch · Solo',
    image: { src: '/images/projects/jemero-pipeline.webp', alt: 'Jemero pipeline board with sample deals in five stages, from New to Won, each card showing deal value, close date, company and contact.' },
    file: {
      seoTitle: 'Case File: Jemero — a CRM whose objects are data',
      seoDescription: 'Rishi Gurung’s pre-launch multi-tenant SaaS CRM: a metadata-driven data model on PostgreSQL, Yjs co-editing, email and calendar sync, workflow automation and a webhooks API, built on Nuxt 4, Hono and Drizzle.',
      kicker: 'Case File · Exhibit A · Jemero',
      headline: 'The CRM that is mostly data',
      lead: 'Two multi-tenant systems hit the same wall from opposite sides. Jemero is the subject’s own answer to it: a multi-tenant SaaS CRM whose custom objects and fields are rows, not code.',
      filed: 'Pre-launch',
      caption: 'Fig. 1 — the Jemero pipeline board, pre-launch build. Sample data.',
      body: [
        { p: 'The subject has worked on two multi-tenant business systems — a CRM and a farm ERP — and both met the same wall. A CRM with one fixed idea of a “lead” is wrong for its second customer; an ERP that covers piggery, hatchery and shrimp with one generic record describes none of them well. The usual escape routes are forking per customer, or bolting on custom fields and hoping.' },
        { p: 'NavCRM’s metadata-driven fields started the thought. Jemero takes it much further: a custom object, with its fields and relationships, is data in the database rather than a folder of code. Adding a new kind of record becomes a write, not a deploy, and two businesses run the same build and see different products.' },
        { p: 'The data model is the core of the file. It runs on PostgreSQL and combines JSONB with relational tables, with partitioned records and full-text search, so custom fields stay flexible without giving up indexes and joins where they matter.' },
        { quote: '“A new kind of record should be a write, not a deploy.”' },
        { p: 'Around that core sit the parts a CRM is judged on: email and calendar sync, workflow automation, real-time co-editing with Yjs, a public REST API with webhooks, and an interface in 11 languages.' },
        { p: 'The costs are entered plainly. Queries get indirect, so types, autocomplete and migrations that warn of breakage all have to be rebuilt. Validation moves to runtime. And the escape hatch matters more than the abstraction, because every system like this eventually meets a requirement the metadata cannot express.' },
        { p: 'The codebase is built with Claude Code from written specs, and every change is reviewed and tested before it merges: 244 test files across Vitest and Playwright, 92 database migrations and Docker-based CI/CD. The stack is Nuxt 4 and Vue 3 on the front, Hono on the back, and Drizzle ORM over PostgreSQL.' },
        { p: 'Status: a personal project, pre-launch. It is here because the question it asks — how much of a business system can be data instead of code — is the one under the subject’s day job.' }
      ],
      specs: [
        ['Front-end', 'Nuxt 4 · Vue 3'],
        ['Back-end', 'Hono'],
        ['Data', 'PostgreSQL · Drizzle ORM'],
        ['Model', 'Metadata-driven · JSONB + relational'],
        ['Real-time', 'Yjs co-editing'],
        ['API', 'Public REST · webhooks'],
        ['Tests', '244 files · Vitest · Playwright'],
        ['Delivery', 'Docker · CI/CD'],
        ['Role', 'Solo · personal'],
        ['Status', 'Pre-launch']
      ],
      related: ['navcrm', 'navfarm'],
      visit: { href: 'https://jemero.com', label: 'Inspect the evidence — visit jemero.com →' }
    }
  },
  {
    slug: 'navcrm',
    letter: 'B',
    featured: true,
    client: 'Prudence · NavCRM',
    source: 'consultingprudence.com — product page',
    title: 'NavCRM',
    summary: 'A multi-tenant CRM built by the subject as its sole developer, from database design to the Android app: a NestJS and Drizzle REST API, a Next.js web app and a React Native app, with SSO, 2FA and role-based access. In internal production use.',
    tags: ['NestJS', 'Next.js', 'React Native', 'MySQL', 'Drizzle', 'SSO · 2FA'],
    year: '2026 — Now · Sole developer',
    image: { src: '/images/projects/navcrm-dashboard.webp', alt: 'NavCRM web dashboard with sample data: lead, deal and won-deal counters, a sales pipeline funnel, sales channel and deal-stage charts, and a calendar with upcoming tasks.' },
    file: {
      seoTitle: 'Case File: NavCRM — a multi-tenant CRM, built alone',
      seoDescription: 'How Rishi Gurung built NavCRM as its sole developer: a NestJS and Drizzle REST API, a Next.js web app and a React Native Android app, with tenant isolation, SSO, 2FA and a CI gate on every pull request.',
      kicker: 'Case File · Exhibit B · NavCRM',
      headline: 'One developer, three surfaces',
      lead: 'A multi-tenant CRM with a REST API, a web app and an Android app, all built by one person. The subject started it as a prototype during an internship and has been its sole developer since. It is in internal production use.',
      filed: '2026 — ongoing',
      caption: 'Fig. 1 — the NavCRM web dashboard, as shown on the product’s public page. Sample data.',
      body: [
        { p: 'NavCRM is a multi-tenant CRM platform. The first prototype came out of a mobile internship between January and April 2026: backend APIs, web and mobile screens and login, built alone and revised from user feedback. From May 2026, as a Software Developer at Prudence Technology, the subject took it the rest of the way as its sole developer, from database design to the Android app.' },
        { p: 'The system is three surfaces over one API: a NestJS REST backend on Drizzle ORM, a Next.js web app and a React Native Android app. The working parts are the ones a CRM lives on — leads, opportunities, tasks, meetings, notes, contacts, clients and complaint tickets — plus metadata-driven fields and a platform admin portal.' },
        { p: 'Tenant isolation is the structural decision. Operators and tenants live in separate MySQL databases, so one customer’s records never share tables with another’s. On top of that sit role-based permissions, JWT authentication with SSO and two-factor sign-in, Socket.IO for real-time updates and Firebase for push notifications.' },
        { quote: '“The API is the real product. A web page can be reloaded; a mobile build cannot.”' },
        { p: 'Being the only developer changes what “done” means. Adding one field is an API change, a validation change, a web form, a mobile form and a migration, and nobody else is there to catch what it breaks. So the subject wrote test suites for the backend, the web app and the mobile app, and set up a CI gate that runs lint, build and tests on every pull request before anything merges.' },
        { p: 'The figure is the dashboard as it appears on the product’s public page, with sample data. Screens from the live system are not entered in evidence: they carry real customer records.' }
      ],
      specs: [
        ['Back-end', 'NestJS · Drizzle ORM'],
        ['Web', 'Next.js'],
        ['Mobile', 'React Native · Android'],
        ['Data', 'MySQL · operator and tenant databases'],
        ['Auth', 'JWT · SSO · 2FA · roles'],
        ['Real-time', 'Socket.IO · Firebase push'],
        ['Quality', 'Tests on all three surfaces · CI on every PR'],
        ['Role', 'Sole developer'],
        ['Entered', '2026'],
        ['Status', 'In internal production use']
      ],
      related: ['jemero', 'navfarm'],
      visit: { href: 'https://consultingprudence.com/navcrm', label: 'Inspect the evidence — NavCRM on consultingprudence.com →' }
    }
  },
  {
    slug: 'navfarm',
    letter: 'C',
    featured: true,
    client: 'Prudence · NAVFarm platform',
    source: 'the NAVFarm console — sample data',
    title: 'NAVFarm',
    summary: 'A farm ERP rebuilt as a multi-tenant platform: every tenant provisioned with its own isolated data, and piggery, hatchery and shrimp kept genuinely separate. Co-developed in a team of two, including a voice assistant that turns speech into records and reminders.',
    tags: ['Next.js', 'NestJS', 'MySQL', 'Redis', 'Drizzle', 'LLM · speech-to-text'],
    year: '2026 — Now · Team of two',
    image: { src: '/images/projects/navfarm-dashboard.webp', alt: 'NAVFarm management console dashboard with sample figures: pigs to slaughter, average weight, cost of sales, gross margin and overheads, each shown for the month and year to date against budget.' },
    file: {
      seoTitle: 'Case File: NAVFarm — a multi-tenant farm ERP',
      seoDescription: 'How Rishi Gurung co-develops NAVFarm, a multi-tenant farm ERP where every tenant is provisioned with its own isolated data — Next.js, NestJS, Drizzle, MySQL and Redis — plus a voice assistant built on speech-to-text and an LLM.',
      kicker: 'Case File · Exhibit C · NAVFarm',
      headline: 'One roof, many farms',
      lead: 'A farm ERP where one customer is a company — or several — running piggery, hatchery and shrimp at once. The subject co-develops the platform in a team of two, and the structure underneath it is what this file is about.',
      filed: '2026 — ongoing',
      caption: 'Fig. 1 — the NAVFarm console dashboard. Farm names and figures replaced with sample data.',
      body: [
        { p: 'NAVFarm is an ERP and operations platform for farm businesses. A single customer is not a single farm: it is a company, or several, running different kinds of operation — piggery, hatchery, shrimp — each with its own way of recording what happened today. The job is a redevelopment rather than a greenfield build: a system already in use, with data in it and people depending on it.' },
        { p: 'The structural decision the platform rests on is that a tenant is provisioned, not filtered. Each one gets its own isolated data instead of sharing tables behind a tenant_id column. Beneath it sit companies and operational areas, and beneath those the lines of business. Almost every question the product answers — who may see this record, which company owns this animal, what “this month” means for a hatchery versus a shrimp pond — is answered by walking that hierarchy.' },
        { p: 'Isolation is not free, and the file records where the bill lands. Provisioning becomes a first-class operation that has to succeed or roll back cleanly. Migrations fan out across every tenant and can partially fail. Anything platform-wide needs a deliberate answer rather than a GROUP BY. For a product whose customers are separate businesses, the desk regards it as the right trade.' },
        { quote: '“A tenant is not a row.”' },
        { p: 'Piggery, hatchery and shrimp are not three copies of one module with different labels. The working answer is a shared spine — tenancy, companies, operational areas, identity, reporting — with the domain-specific parts kept genuinely separate. An Nx monorepo keeps those boundaries visible in the dependency graph instead of in someone’s head.' },
        { p: 'Day to day the subject owns major frontend and product workflows — master data, inventory, sales, batch creation, daily feed and activity entry, multi-tenant access, user and role management — across NestJS services, Next.js interfaces and the MySQL schema underneath. The job also covers code review, releases and deployments, and the server issues that come with running a live system.' },
        { p: 'The subject also built the platform’s voice assistant. Speech is converted to text and an LLM parses the intent, so people on the farm can enter records and set reminders by speaking instead of typing.' },
        { p: 'The figure is the console dashboard with every farm name and figure replaced by sample data. Screens with customers’ live data are not entered in evidence.' }
      ],
      specs: [
        ['Front-end', 'Next.js'],
        ['Back-end', 'NestJS'],
        ['Data', 'MySQL · Drizzle ORM · Redis'],
        ['Repository', 'Nx monorepo'],
        ['Tenancy', 'Provisioned · isolated per tenant'],
        ['Voice', 'Speech-to-text · LLM intent parsing'],
        ['Hosting', 'Windows · IIS'],
        ['Role', 'Co-developer · team of two'],
        ['Entered', '2026'],
        ['Status', 'Ongoing']
      ],
      related: ['navcrm', 'jemero']
    }
  },
  {
    slug: 'sih-2023',
    letter: 'D',
    featured: true,
    client: 'Smart India Hackathon · 2023',
    source: 'a concept mockup — not a screenshot',
    title: 'SIH Grand Finalist',
    summary: 'Bharat Bharman, an app for exploring India’s culture and heritage, built for Smart India Hackathon 2023 and taken to the grand finale as one of 1,282 teams selected from more than 44,000, about the top 3%. The subject built the Node.js/Express backend and the FastAPI recommendation service. Not publicly released.',
    tags: ['Node.js', 'Express', 'FastAPI', 'React', 'Culture & heritage'],
    year: '2023 · Team · ~Top 3%',
    image: { src: '/images/projects/sih-2023-concept.webp', alt: 'Concept mockup of Bharat Bharman: three phone screens for exploring Indian heritage sites, a heritage site page and a list of sites picked for the traveller, beside the theme, the entry and the result.' },
    file: {
      seoTitle: 'Case File: Smart India Hackathon 2023 — grand finalist',
      seoDescription: 'Rishi Gurung’s Smart India Hackathon 2023 grand-finalist project, Bharat Bharman: an app about India’s culture and heritage with a Node.js/Express backend and a FastAPI recommendation service, one of 1,282 teams selected from 44,000+.',
      kicker: 'Case File · Exhibit D · Smart India Hackathon',
      headline: 'The hackathon that went to the final',
      lead: 'At Smart India Hackathon 2023, the subject’s team built Bharat Bharman, an app for exploring India’s culture and heritage, and took it to the grand finale as one of 1,282 teams selected from more than 44,000. The backend and the recommendation service were Rishi’s part of it.',
      filed: '2023',
      caption: 'Fig. 1 — concept mockup drawn for this file; not a screenshot of the hackathon build, which was never publicly released.',
      body: [
        { p: 'Smart India Hackathon is a nationwide hackathon. In 2023, 1,282 teams were selected for the grand finale from more than 44,000, about the top 3%, and the subject’s team was one of them.' },
        { p: 'The theme was India’s culture and heritage. Bharat Bharman was built for the hackathon: an app for exploring heritage sites, reading about each one and getting suggestions for where to go next. Rishi’s part was the backend — a Node.js and Express service and a FastAPI recommendation service alongside it — plus contributions to the React frontend. It was never publicly released.' },
        { quote: '“Grand finalist, Smart India Hackathon 2023 — about the top 3%.”' },
        { p: 'It is the earliest exhibit in the file, entered during a B.Tech in Computer Science at Chandigarh Engineering College. With no public release to photograph, the figure above is a concept mockup drawn for this page.' }
      ],
      specs: [
        ['Project', 'Bharat Bharman'],
        ['Theme', 'India’s culture and heritage'],
        ['Back-end', 'Node.js · Express'],
        ['Service', 'FastAPI recommendations'],
        ['Front-end', 'React (contributed)'],
        ['Result', 'Grand finalist · ~top 3%'],
        ['Field', '1,282 of 44,000+ teams'],
        ['Release', 'Built for SIH · not public'],
        ['Role', 'Team member'],
        ['Entered', '2023']
      ],
      related: ['jemero', 'navcrm']
    }
  },
  {
    slug: 'navfarm-com',
    letter: 'E',
    client: 'Client · navfarm.com',
    source: 'navfarm.com',
    title: 'Navfarm.com',
    summary: 'The public site for a farm-software company, rebuilt solo from a static HTML export in Tailwind CSS and JavaScript. A Cloudflare CDN, caching, asset work and lazy loading took average load time from about 6.5s to under 3s.',
    tags: ['Tailwind CSS', 'JavaScript', 'Cloudflare CDN', 'Google Sheets'],
    year: '2025 · Solo',
    image: {
      src: '/images/projects/navfarm-site.webp',
      alt: 'The navfarm.com homepage: the navfarm wordmark and navigation above the headline “Digitize Poultry, Dairy, Livestock & Crop Farming – All from One Powerful Platform”, with a “Talk to Expert” button and an illustration of livestock beside a hand holding a phone.'
    },
    file: {
      seoTitle: 'Case File: Navfarm.com — from 6.5 seconds to under 3',
      seoDescription: 'How Rishi Gurung rebuilt navfarm.com from a static HTML export and cut its average load time from about 6.5s to under 3s on shared Linux hosting.',
      kicker: 'Case File · Exhibit E · navfarm.com',
      headline: 'From six and a half seconds to under three',
      lead: 'A public website for a farm-software company, rebuilt from a static HTML export on the shared hosting it already ran on, and made to load in under half the time it used to.',
      filed: '2025',
      caption: 'Fig. 1 — the navfarm.com homepage, as published.',
      body: [
        { p: 'Before NAVFarm the platform, there was navfarm.com the website. From October to December 2025 the subject worked on contract and rebuilt the public site alone, from a static HTML export, in Tailwind CSS and JavaScript.' },
        { p: 'The constraint was the environment. The site had to stay on the shared Linux hosting it already lived on, so the work went into what could be changed inside it rather than into replacing it.' },
        { quote: '“Average load time: from about 6.5 seconds to under 3.”' },
        { p: 'The measurable part of the file is speed. Through a Cloudflare CDN, caching, asset optimisation and lazy loading, average load time fell from about 6.5 seconds to under 3.' },
        { p: 'The site also does some work of its own: an ROI calculator, and lead forms that write straight to Google Sheets.' },
        { p: 'Three months later the subject was at Prudence Technology, working on the NAVFarm platform itself — Exhibit B.' }
      ],
      specs: [
        ['Stack', 'Tailwind CSS · JavaScript'],
        ['Host', 'Shared Linux hosting'],
        ['Speed', '~6.5s → under 3s average load'],
        ['Methods', 'Cloudflare CDN · caching · lazy loading'],
        ['Extras', 'ROI calculator · lead forms'],
        ['Role', 'Contract · solo'],
        ['Entered', 'Oct — Dec 2025'],
        ['Status', 'Live']
      ],
      related: ['navfarm', 'consultingprudence'],
      visit: { href: 'https://navfarm.com', label: 'Inspect the evidence — visit the site →' }
    }
  },
  {
    slug: 'consultingprudence',
    letter: 'F',
    client: 'Prudence · consultingprudence.com',
    source: 'no approved capture on file',
    title: 'Consulting Prudence',
    summary: 'A consultancy site in Next.js and Tailwind CSS with a SQLite-backed blog, and a booking chatbot on the OpenAI API: tool calling, LangChain and streamed replies, with bookings saved to Google Sheets. Filed as a solo job.',
    tags: ['Next.js', 'OpenAI API', 'LangChain', 'Tool calling', 'Google Sheets'],
    year: '2026 · Solo',
    redacted: { reason: 'No approved capture on file', line: 'Consultancy site with a booking chatbot' },
    file: {
      seoTitle: 'Case File: Consulting Prudence — a site that books the meeting',
      seoDescription: 'How Rishi Gurung built consultingprudence.com in Next.js, with a chatbot on the OpenAI API, tool calling and LangChain that books consultations and saves them to Google Sheets.',
      kicker: 'Case File · Exhibit F · consultingprudence.com',
      headline: 'A front door that books the meeting',
      lead: 'A consultancy website built in Next.js, with an assistant that does more than talk: it books the consultation and tells the consultant.',
      filed: '2026',
      caption: 'Fig. 1 — no approved capture on file.',
      body: [
        { p: 'During the internship at Prudence Technology, between January and April 2026, the subject built consultingprudence.com in Next.js and Tailwind CSS, with a SQLite-backed blog, and fixed its on-page SEO.' },
        { p: 'The exhibit’s distinguishing feature is the chatbot. It runs on the OpenAI API with tool calling and LangChain, streams its replies, and acts rather than merely answers: rule-based consultation booking, a notification to the consultant, and the booking saved to Google Sheets.' },
        { quote: '“The visitor asks a question. The site answers — and then books them in.”' },
        { p: 'The desk notes the division of labour. The model handles the conversation; the booking itself follows rules the business set; and the record lands in a tool the business already uses.' }
      ],
      specs: [
        ['Front-end', 'Next.js · Tailwind CSS'],
        ['Blog', 'SQLite-backed'],
        ['AI', 'OpenAI API · tool calling · LangChain'],
        ['Replies', 'Streamed'],
        ['Booking', 'Rule-based consultations'],
        ['Data', 'Google Sheets'],
        ['Role', 'Solo'],
        ['Entered', '2026 · internship']
      ],
      related: ['navfarm-com', 'navcrm'],
      visit: { href: 'https://consultingprudence.com', label: 'Inspect the evidence — visit the site →' }
    }
  },
  {
    slug: 'notionlite',
    letter: 'G',
    client: 'Personal · NotionLite',
    source: 'a personal build',
    title: 'NotionLite',
    summary: 'A Notion-style workspace — nested pages, drag-and-drop blocks, public and private sharing, per-block comments — built to understand how editors actually work.',
    tags: ['Next.js', 'Block editor', 'Auth', 'Comments'],
    year: 'Personal',
    redacted: { reason: 'Personal build · no capture on file', line: 'Block-based collaborative workspace' },
    file: {
      seoTitle: 'Case File: NotionLite — building an editor to understand one',
      seoDescription: 'Rishi Gurung’s Notion-style workspace: nested pages, block-based editing with drag-and-drop, public and private sharing, and per-block comments.',
      kicker: 'Case File · Exhibit G · Personal',
      headline: 'Building an editor to understand one',
      lead: 'A Notion-style workspace with nested pages, blocks you can drag, sharing and comments — built for the only reason that reliably teaches how editors work: building one.',
      filed: 'Personal project',
      caption: 'Fig. 1 — a personal build; no capture on file.',
      body: [
        { p: 'NotionLite is an independent build: a Notion-style collaborative workspace. It covers nested pages, block-based editing with drag-and-drop, authentication, public and private sharing, collaboration, per-block comments and a small amount of AI writing assistance.' },
        { p: 'Editors look simple and are not. A document is a tree of blocks, not a string, so every interaction is a tree edit. Keyboard behaviour is the product: Enter, Backspace at the start of a block, and arrows across block boundaries are where an editor feels right or broken. And state has to be authoritative somewhere — the browser’s own editing model will fight for that authority if allowed.' },
        { quote: '“Structure does the work that decoration is usually asked to do.”' },
        { p: 'The aim was calm interaction: how much can be removed before an interface stops being usable. The finding, mostly, is that spacing and alignment say what a block is. A border is not needed for that.' },
        { p: 'Sharing is where it got interesting. Nested pages with public and private sharing is a permission problem in a document’s clothes: a page inherits from its parent until something overrides it, and a comment belongs to a block whose page can change visibility after the comment exists. None of it shows in the interface, which is the point, and it was most of the work.' },
        { p: 'A personal project, not a product: there are no usage numbers, and none are invented here.' }
      ],
      specs: [
        ['Front-end', 'Next.js'],
        ['Editor', 'Block-based · drag-and-drop'],
        ['Pages', 'Nested · inherited permissions'],
        ['Sharing', 'Public · private'],
        ['Extras', 'Per-block comments · AI assist'],
        ['Role', 'Solo · personal'],
        ['Status', 'Personal build']
      ],
      related: ['jemero', 'sih-2023']
    }
  }
]

export const exhibitBySlug = (slug: string) => exhibits.find(e => e.slug === slug)
