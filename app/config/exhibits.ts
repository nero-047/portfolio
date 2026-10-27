/**
 * The evidence file: every exhibit on the front page and its full case file.
 * Single source for the homepage exhibit list and /case-files/[slug].
 *
 * Facts only, drawn from Rishi's résumé and project write-ups (content/work/):
 * no invented metrics, users or outcomes. The paper writes about "the subject" and
 * "Rishi" in the third person and never uses a pronoun. Client systems carry no
 * screenshots (see PROJECT-IMAGES.md): their frame shows a redacted evidence card.
 */
export type CaseBlock = { p: string } | { quote: string }

export interface Exhibit {
  slug: string
  letter: string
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
    slug: 'navfarm',
    letter: 'A',
    client: 'Prudence · NAVFarm platform',
    source: 'a client system — withheld',
    title: 'NAVFarm',
    summary: 'A farm ERP rebuilt as a multi-tenant platform: every tenant provisioned with its own isolated data, companies and operational areas beneath it, and piggery, hatchery and shrimp kept genuinely separate. Co-developed in a team of two.',
    tags: ['Nx', 'Next.js', 'NestJS', 'Drizzle', 'MySQL', 'Redis'],
    year: '2026 — Now · Team of two',
    redacted: { reason: 'Client software · customer data', line: 'Multi-tenant farm ERP — piggery, hatchery, shrimp' },
    file: {
      seoTitle: 'Case File: NAVFarm — a multi-tenant farm ERP',
      seoDescription: 'How Rishi Gurung co-develops NAVFarm, a multi-tenant farm ERP where every tenant is provisioned with its own isolated data — Nx, Next.js, NestJS, Drizzle and MySQL.',
      kicker: 'Case File · Exhibit A · NAVFarm',
      headline: 'One roof, many farms',
      lead: 'A farm ERP where one customer is a company — or several — running piggery, hatchery and shrimp at once. The subject co-develops the platform in a team of two, and the structure underneath it is what this file is about.',
      filed: '2026 — ongoing',
      caption: 'Fig. 1 — withheld: client software with customer data in it.',
      body: [
        { p: 'NAVFarm is an ERP and operations platform for farm businesses. A single customer is not a single farm: it is a company, or several, running different kinds of operation — piggery, hatchery, shrimp — each with its own way of recording what happened today. The job is a redevelopment rather than a greenfield build: a system already in use, with data in it and people depending on it.' },
        { p: 'The structural decision the platform rests on is that a tenant is provisioned, not filtered. Each one gets its own isolated data instead of sharing tables behind a tenant_id column. Beneath it sit companies and operational areas, and beneath those the lines of business. Almost every question the product answers — who may see this record, which company owns this animal, what “this month” means for a hatchery versus a shrimp pond — is answered by walking that hierarchy.' },
        { p: 'Isolation is not free, and the file records where the bill lands. Provisioning becomes a first-class operation that has to succeed or roll back cleanly. Migrations fan out across every tenant and can partially fail. Anything platform-wide needs a deliberate answer rather than a GROUP BY. For a product whose customers are separate businesses, the desk regards it as the right trade.' },
        { quote: '“A tenant is not a row.”' },
        { p: 'Piggery, hatchery and shrimp are not three copies of one module with different labels. The working answer is a shared spine — tenancy, companies, operational areas, identity, reporting — with the domain-specific parts kept genuinely separate. An Nx monorepo keeps those boundaries visible in the dependency graph instead of in someone’s head.' },
        { p: 'Day to day the subject owns major frontend and product workflows — master data, inventory, sales, batch creation, daily feed and activity entry, multi-tenant access, user and role management — across NestJS services, Next.js interfaces and the MySQL schema underneath, through to deployment on Windows and IIS. A change rarely stays in one of those layers, and following it all the way to the server it runs on is where most of the lessons came from.' },
        { p: 'No screenshots are entered in evidence. NAVFarm is client software and its interface shows customer data; the structure is the subject’s to explain, the screens are not.' }
      ],
      specs: [
        ['Front-end', 'Next.js'],
        ['Back-end', 'NestJS'],
        ['Data', 'MySQL · Drizzle ORM · Redis'],
        ['Repository', 'Nx monorepo'],
        ['Tenancy', 'Provisioned · isolated per tenant'],
        ['Hosting', 'Windows · IIS'],
        ['Role', 'Co-developer · team of two'],
        ['Entered', '2026'],
        ['Status', 'Ongoing']
      ],
      related: ['navcrm', 'navfarm-com']
    }
  },
  {
    slug: 'navcrm',
    letter: 'B',
    client: 'Prudence · NavCRM',
    source: 'a client system — withheld',
    title: 'NavCRM',
    summary: 'A multi-tenant CRM found part-built and carried to completion across web, API and React Native — leads, tickets, metadata-driven fields, SSO and 2FA. Maintained by the subject ever since.',
    tags: ['React Native', 'Web', 'REST API', 'JWT', 'SSO', '2FA'],
    year: '2026 — Now',
    redacted: { reason: 'Client software · screenshots restricted', line: 'Multi-tenant CRM — web, API and React Native' },
    file: {
      seoTitle: 'Case File: NavCRM — finishing a multi-tenant CRM',
      seoDescription: 'How Rishi Gurung took a part-built multi-tenant CRM to completion across a React Native app, a web interface and the API behind both — and maintains it now.',
      kicker: 'Case File · Exhibit B · NavCRM',
      headline: 'Finishing somebody else’s system',
      lead: 'A multi-tenant CRM was already part-built when the subject arrived on a mobile internship. It is finished now, it runs on web and mobile, and when something is wrong with it, Rishi is the one who fixes it.',
      filed: '2026 — ongoing',
      caption: 'Fig. 1 — withheld: client software, screenshots restricted.',
      body: [
        { p: 'NavCRM is a multi-tenant CRM platform. It was part-built when the subject picked it up, during what was nominally a mobile internship, and the work grew from there: the core multi-tenant web and backend capabilities, the APIs behind the React Native application, and then the rest of the way to completion. Rishi maintains it now.' },
        { p: 'The working parts are the ones a CRM lives on — leads, opportunities, tasks, meetings, notes, contacts, clients and complaint tickets — plus metadata-driven fields, SSO, two-factor authentication, JWT auth and a platform admin portal.' },
        { quote: '“Finishing someone else’s system is a different job from starting your own, and it is the job most software actually is.”' },
        { p: 'The hard part of an inherited system is not the next feature; it is knowing what the next feature will break. Adding one field is an API change, a validation change, a web form, a mobile form, a migration, and a question about every client still running an older build. None of that is on the ticket, so most of the work is reading before writing: following a value from the screen it is typed on to the shape it is stored in, and back out to everywhere that reads it.' },
        { p: 'Two findings recur in the file. The API is the real product: a web page can be reloaded, a mobile build cannot, so anything the API does loosely becomes a permanent tax that the mobile client pays longest. And “it works” is not a property of a feature but of a feature on one client version talking to one API version.' },
        { p: 'No screenshots or figures are entered in evidence. This is client software with real customer data in it; the shape of the system and the reasoning applied inside it are what belong on a public page.' }
      ],
      specs: [
        ['Surfaces', 'Web · React Native · REST API'],
        ['Tenancy', 'Multi-tenant'],
        ['Auth', 'JWT · SSO · 2FA'],
        ['Modules', 'Leads · tasks · tickets · admin portal'],
        ['Fields', 'Metadata-driven'],
        ['Role', 'Completed and maintains'],
        ['Entered', '2026'],
        ['Status', 'Ongoing']
      ],
      related: ['navfarm', 'zrm']
    }
  },
  {
    slug: 'navfarm-com',
    letter: 'C',
    client: 'Client · navfarm.com',
    source: 'navfarm.com',
    title: 'Navfarm.com',
    summary: 'The public site for a farm-software company, built solo inside an existing WordPress environment. Asset work, a CDN and lazy loading took average load time from about 6.0s to 3.2s.',
    tags: ['HTML', 'Tailwind', 'jQuery', 'WordPress', 'CDN'],
    year: '2025 · Solo',
    image: {
      src: '/images/projects/navfarm-site.webp',
      alt: 'The navfarm.com homepage: the navfarm wordmark and navigation above the headline “Digitize Poultry, Dairy, Livestock & Crop Farming – All from One Powerful Platform”, with a “Talk to Expert” button and an illustration of livestock beside a hand holding a phone.'
    },
    file: {
      seoTitle: 'Case File: Navfarm.com — six seconds down to three',
      seoDescription: 'How Rishi Gurung built the navfarm.com public site inside an existing WordPress environment and cut its average load time from around 6.0s to 3.2s.',
      kicker: 'Case File · Exhibit C · navfarm.com',
      headline: 'Six seconds down to three',
      lead: 'A public website for a farm-software company, built inside the WordPress-hosted environment it already ran on — and made to load in roughly half the time it used to.',
      filed: '2025',
      caption: 'Fig. 1 — the navfarm.com homepage, as published.',
      body: [
        { p: 'Before NAVFarm the platform, there was navfarm.com the website. From October to December 2025 the subject worked on contract and built the public site independently, with HTML, CSS, JavaScript, jQuery and Tailwind, inside the WordPress-hosted environment the company already ran.' },
        { p: 'The constraint was the environment. The site had to live where it already lived, so the work went into what could be changed inside it rather than into replacing it.' },
        { quote: '“Average load time: from around 6.0 seconds to 3.2.”' },
        { p: 'The measurable part of the file is speed. Through asset optimisation, a CDN, lazy loading and JavaScript work, average load time fell from around 6.0 seconds to 3.2.' },
        { p: 'Three months later the subject was at Prudence Technology, working on the NAVFarm platform itself — Exhibit A.' }
      ],
      specs: [
        ['Stack', 'HTML · CSS · JavaScript · jQuery · Tailwind'],
        ['Host', 'Existing WordPress environment'],
        ['Speed', '~6.0s → 3.2s average load'],
        ['Methods', 'Assets · CDN · lazy loading'],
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
    letter: 'D',
    client: 'Prudence · consultingprudence.com',
    source: 'no approved capture on file',
    title: 'Consulting Prudence',
    summary: 'A consultancy site built end to end in Next.js, with an OpenAI chatbot that uses function calling to book consultations, notify the consultant and write to Google Sheets. Filed as a solo job.',
    tags: ['Next.js', 'OpenAI API', 'Function calling', 'Google Sheets'],
    year: '2026 · Solo',
    redacted: { reason: 'No approved capture on file', line: 'Consultancy site with a booking chatbot' },
    file: {
      seoTitle: 'Case File: Consulting Prudence — a site that books the meeting',
      seoDescription: 'How Rishi Gurung built consultingprudence.com end to end in Next.js, with an OpenAI function-calling chatbot that books consultations and writes to Google Sheets.',
      kicker: 'Case File · Exhibit D · consultingprudence.com',
      headline: 'A front door that books the meeting',
      lead: 'A consultancy website built end to end in Next.js, with an assistant that does more than talk: it books the consultation and tells the consultant.',
      filed: '2026',
      caption: 'Fig. 1 — no approved capture on file.',
      body: [
        { p: 'During the internship at Prudence Technology, between January and April 2026, the subject built consultingprudence.com end to end in Next.js.' },
        { p: 'The exhibit’s distinguishing feature is the chatbot. It runs on the OpenAI API with function calling, which lets it act rather than merely answer: rule-based consultation booking, a notification to the consultant, and the details written through to Google Sheets.' },
        { quote: '“The visitor asks a question. The site answers — and then books them in.”' },
        { p: 'The desk notes the division of labour. The model handles the conversation; the booking itself follows rules the business set; and the record lands in a tool the business already uses.' }
      ],
      specs: [
        ['Front-end', 'Next.js'],
        ['AI', 'OpenAI API · function calling'],
        ['Booking', 'Rule-based consultations'],
        ['Notify', 'Consultant notifications'],
        ['Data', 'Google Sheets'],
        ['Role', 'Solo · end to end'],
        ['Entered', '2026 · internship']
      ],
      related: ['navfarm-com', 'navcrm'],
      visit: { href: 'https://consultingprudence.com', label: 'Inspect the evidence — visit the site →' }
    }
  },
  {
    slug: 'zrm',
    letter: 'E',
    client: 'Personal · ZRM',
    source: 'nothing public yet',
    title: 'ZRM',
    summary: 'A CRM where modules are data rather than code — industry templates and workflow automation on a metadata-driven core. Nuxt on Cloudflare Pages, Hono on a VPS. In progress, and labelled as such.',
    tags: ['Nx', 'Nuxt', 'Hono', 'Drizzle', 'Neon', 'Clerk'],
    year: 'In progress',
    redacted: { reason: 'In progress · nothing public yet', line: 'Metadata-driven CRM — modules as data' },
    file: {
      seoTitle: 'Case File: ZRM — a CRM whose modules are data',
      seoDescription: 'Rishi Gurung’s in-progress experiment: a metadata-driven CRM where modules are rows rather than code — Nx, Nuxt, Hono, Drizzle over Neon, on Cloudflare Pages and a VPS.',
      kicker: 'Case File · Exhibit E · Personal',
      headline: 'The CRM that is mostly data',
      lead: 'Two multi-tenant systems hit the same wall from opposite sides. ZRM is the subject’s own-time experiment in going around it: a CRM whose modules are rows, not code.',
      filed: 'In progress',
      caption: 'Fig. 1 — in progress; nothing public to photograph yet.',
      body: [
        { p: 'The subject has worked on two multi-tenant business systems — a CRM and a farm ERP — and both met the same wall. A CRM with one fixed idea of a “lead” is wrong for its second customer; an ERP that covers piggery, hatchery and shrimp with one generic record describes none of them well. The usual escape routes are forking per customer, or bolting on custom fields and hoping.' },
        { p: 'NavCRM’s metadata-driven fields started the thought. ZRM takes it much further: a module — its entities, fields and relationships — is a row in a database rather than a folder of code. Adding a new kind of record becomes a write, not a deploy; an industry template becomes seed data rather than a branch; two businesses run the same binary and see different products.' },
        { quote: '“Finding out whether the trade is worth it is the point of building it.”' },
        { p: 'The costs are entered plainly. Queries get indirect, so types, autocomplete and migrations that warn of breakage all have to be rebuilt. Validation moves to runtime. And the escape hatch matters more than the abstraction, because every system like this eventually meets a requirement the metadata cannot express.' },
        { p: 'The stack follows the problem. Nx, because the schema layer must agree exactly between front and back. Nuxt and Hono, because the frontend is static-first and the backend wants to be small. Drizzle over Neon, Upstash Redis for what should not touch Postgres on every request, and Clerk because authentication is a solved problem. The static frontend sits on Cloudflare Pages; the long-lived backend on a plain VPS.' },
        { p: 'Status: in progress, with no users, no uptime and no numbers, and the file will not pretend otherwise. It is here because the question it asks — how much of a business system can be data instead of code — is the one under the subject’s day job.' }
      ],
      specs: [
        ['Repository', 'Nx monorepo'],
        ['Front-end', 'Nuxt'],
        ['Back-end', 'Hono'],
        ['Data', 'Drizzle · Neon · Upstash Redis'],
        ['Auth', 'Clerk'],
        ['Hosting', 'Cloudflare Pages · VPS'],
        ['Role', 'Solo · personal'],
        ['Status', 'In progress']
      ],
      related: ['navcrm', 'navfarm']
    }
  },
  {
    slug: 'notionlite',
    letter: 'F',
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
      kicker: 'Case File · Exhibit F · Personal',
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
      related: ['zrm', 'sih-2023']
    }
  },
  {
    slug: 'sih-2023',
    letter: 'G',
    client: 'Smart India Hackathon · 2023',
    source: 'the hackathon floor',
    title: 'SIH Grand Finalist',
    summary: 'A cultural-heritage platform taken to the Smart India Hackathon grand finale. The subject built the Node.js/Express backend and the FastAPI recommendation service, and contributed to the React frontend.',
    tags: ['Node.js', 'Express', 'FastAPI', 'React'],
    year: '2023 · Team',
    redacted: { reason: 'Hackathon build · no capture on file', line: 'Cultural-heritage platform with recommendations' },
    file: {
      seoTitle: 'Case File: Smart India Hackathon 2023 — grand finalist',
      seoDescription: 'Rishi Gurung’s Smart India Hackathon 2023 grand-finalist project: the Node.js/Express backend and FastAPI recommendation service for a cultural-heritage platform.',
      kicker: 'Case File · Exhibit G · Smart India Hackathon',
      headline: 'The hackathon that went to the final',
      lead: 'At Smart India Hackathon 2023, the subject’s team took a cultural-heritage platform to the grand finale. The backend and the recommendation service were Rishi’s part of it.',
      filed: '2023',
      caption: 'Fig. 1 — a hackathon build; no capture on file.',
      body: [
        { p: 'Smart India Hackathon is a nationwide hackathon, and in 2023 the subject’s team reached its grand finale with a platform for cultural heritage.' },
        { p: 'Rishi’s part of the build was the backend: a Node.js and Express service, a FastAPI recommendation service alongside it, and contributions to the React frontend.' },
        { quote: '“Grand finalist, Smart India Hackathon 2023.”' },
        { p: 'It is the earliest exhibit in the file, entered during a B.Tech in Computer Science at Chandigarh Engineering College — and the first appearance of a pattern the later exhibits repeat: the subject working on the parts of a system nobody sees.' }
      ],
      specs: [
        ['Back-end', 'Node.js · Express'],
        ['Service', 'FastAPI recommendations'],
        ['Front-end', 'React (contributed)'],
        ['Domain', 'Cultural heritage'],
        ['Result', 'Grand finalist'],
        ['Role', 'Team member'],
        ['Entered', '2023']
      ],
      related: ['notionlite', 'zrm']
    }
  }
]

export const exhibitBySlug = (slug: string) => exhibits.find(e => e.slug === slug)
