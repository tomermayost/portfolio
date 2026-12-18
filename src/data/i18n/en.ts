// Bilingual client-facing copy — English (LTR).
export const en = {
  meta: {
    siteTitle: 'Tomer Mayost (תומר מיוסט) | Production-Grade Software for Businesses',
    siteDescription:
      'Tomer Mayost (תומר מיוסט), senior independent software engineer with 6+ years at JFrog, Waycare, and Bond. Custom management systems, web apps with accounts and payments, automations, and AI tools — AI-accelerated delivery with production-grade reliability.',
  },
  nav: {
    services: 'What I build',
    work: 'Work',
    engineering: 'Under the hood',
    process: 'How we work',
    about: 'About',
    faq: 'FAQ',
    contact: 'Get in touch',
    switchLangLabel: 'עברית',
    switchLangAria: 'החלף שפה לעברית',
    skipToContent: 'Skip to main content',
    primaryAria: 'Primary navigation',
    footerAria: 'Footer navigation',
    menuOpen: 'Open navigation menu',
    menuClose: 'Close navigation menu',
  },
  landing: {
    hero: {
      headline: 'Software for your business, built to production-grade standards.',
      headlineAccent: 'production-grade standards.',
      subheadline:
        'Over 6 years as a backend engineer at JFrog, Waycare, and Bond. Today I combine AI-accelerated delivery with senior engineering discipline and automated testing to build management systems, web apps with accounts and payments, automations, and AI tools. You work directly with me, from spec to launch.',
      primaryCta: 'Start a conversation',
      secondaryCta: 'See the work',
      metaLine: 'Short, no-obligation intro call · Fixed price for approved scope · Remote from Israel & worldwide',
      terminal: {
        title: 'release / your-business-system',
        command: '$ deploy --env production',
        checks: [
          'Automated tests passed (85%+)',
          'Code review & security check',
          'Backups & data export ready',
          'Monitoring & logging active',
          'Clean, documented code',
        ],
        live: 'System is live',
      },
      system: { users: 'Customers', app: 'App', data: 'Data', backup: 'Backup', monitoring: 'Monitoring', ok: 'OK' },
    },
    experience: {
      label: '6+ years · Prior engineering roles',
      companies: ['JFrog', 'Waycare', 'Bond', 'Mellanox'],
    },
    sectionLabels: {
      services: 'services',
      engineering: 'engineering',
      work: 'projects',
      testimonial: 'testimonial',
      process: 'process',
      about: 'about',
      faq: 'faq',
      contact: 'contact',
    },
    services: {
      heading: 'What I build',
      seeExample: 'See example',
      fitNote:
        'Best fit: businesses, organizations, and startups that need a dependable system built to last. If you only need a quick one-off brochure page, an off-the-shelf site builder is a better fit.',
      items: [
        {
          title: 'Business management systems',
          description: 'One system your whole team uses on desktop and phone, instead of spreadsheets and group chats.',
          example: 'For example: fault tracking, equipment and inventory, hour logs, and daily operations.',
          projectSlug: 'factory-incident-tracking',
        },
        {
          title: 'Web apps with accounts and payments',
          description: 'Sign-up, permissions, subscriptions, and billing — ready for real customers.',
          example: 'For example: client portals, subscription SaaS products, and secure member areas.',
          projectSlug: 'handover-protocol',
        },
        {
          title: 'Connecting systems and automation',
          description: 'The tools you already use start talking to each other: data flows on its own, and nobody types it twice.',
          example: 'For example: syncing forms, emails, invoices, CRM records, and APIs.',
          projectSlug: '',
        },
        {
          title: 'Data migrations',
          description: 'Moving from an old system to a new one, even when the data is messy: mapping, cleaning, and checking that every record landed in the right place.',
          example: 'For example: consolidating scattered spreadsheets or a legacy database into a verified system.',
          projectSlug: '',
        },
        {
          title: 'Upgrading, fixing, and hardening systems',
          description:
            'A system that half works, is slow, or nobody dares touch — or a prototype built quickly (including with AI) that needs to hold up in production. I get into the code, harden security and tests, stabilize it, and add what is missing.',
          example: 'For example: fixing permissions and data models, adding automated tests, and removing recurring bugs.',
          projectSlug: '',
        },
        {
          title: 'Practical AI tools',
          description: 'Language models and document processing where they genuinely save time — with full control over cost and privacy.',
          example: 'For example: extracting data from documents, smart local-and-cloud routing, and workflow automation.',
          projectSlug: 'ai-smart-router',
        },
      ],
    },
    engineering: {
      heading: 'What is under the hood',
      paragraphs: [
        'Almost any system looks good in a demo. The difference shows six months later: when something breaks on a Friday night, when you need a new feature, when you have ten times the users.',
        'I build the part you do not see to the same standard I built production systems at software companies: automated tests, security, backups, error monitoring, and clean, documented code that is easy to maintain and extend.',
        'I use modern AI tools to speed up routine code, screens, and tests — while architecture, security, code review, and engineering ownership stay entirely mine. Every release passes automated tests (85%+ core coverage), integration checks, and structured logging so issues can be diagnosed in minutes.',
      ],
      xray: {
        layers: { interface: 'Interface', logic: 'Logic & validation', data: 'Data', services: 'Services', testing: 'Testing' },
        pause: 'Pause automatic project cycle',
        play: 'Resume automatic project cycle',
      },
      toolboxLabel: 'My toolbox',
      toolbox: [
        { group: 'Backend', items: ['TypeScript', 'Python', 'Go', 'Java', 'Kotlin'] },
        { group: 'Web', items: ['React', 'Next.js', 'Astro', 'Tailwind CSS'] },
        { group: 'Data', items: ['PostgreSQL', 'Supabase', 'Redis', 'MongoDB', 'MySQL'] },
        { group: 'Cloud & infra', items: ['AWS', 'Cloudflare', 'Docker', 'Kubernetes', 'GitHub Actions'] },
        { group: 'Testing & monitoring', items: ['Playwright', 'Pytest', 'Vitest', 'Jest', 'Prometheus', 'DataDog'] },
        { group: 'AI', items: ['Claude', 'Gemini', 'OpenAI', 'Ollama', 'AI Agents & MCP', 'ONNX'] },
      ],
    },
    work: {
      heading: 'Work',
      subheading: 'Products and systems I have built. Some are private, and I am happy to walk you through those on a call.',
      moreWorkHeading: 'More work · Simulation & open source',
      filtersLabel: 'Filter work',
      filters: {
        all: 'All',
        business: 'For businesses',
        ai: 'AI',
        products: 'My products',
      },
      underTheHood: 'Under the hood',
      filterCount: '{count} projects shown',
    },
    process: {
      heading: 'How we work',
      stepLabel: 'Step',
      steps: [
        {
          title: 'Intro call',
          description: 'A short, no-obligation call about your business, what is missing, and what is slowing you down today. I ask a lot of questions.',
        },
        {
          title: 'Spec & prototype',
          description:
            'A document detailing exactly what we will build — screens, permissions, data structure, cloud cost estimates, and often a clickable interactive demo before writing production code. From that spec we set a fixed price for the approved scope. If we go ahead, the spec is included. If not, you pay only for the spec.',
        },
        {
          title: 'Phased, transparent build',
          description:
            'Work is broken into clear tickets and milestones, and nothing gets built without your approval first. Each phase closes with documentation, automated tests, and working software you can review. Changes outside the approved spec are quoted upfront before work starts.',
        },
        {
          title: 'Launch & warranty',
          description:
            'The system goes live with backups, monitoring, and self-service data export, including a brief team walkthrough and a defined post-launch warranty agreed upfront for bugs and spec mismatches — plus optional ongoing support.',
        },
      ],
    },
    testimonial: {
      heading: 'What people say',
      quote:
        'Tomer is a highly skilled engineer who can spin up any startup in a very fast pace. I would suggest anyone who is building a company to hire him!',
      translation: '',
      author: 'Yoni Davidson',
      context: 'Worked with me on the same team · LinkedIn recommendation',
      moreReferences: 'Additional references, including former engineering managers, are available on request.',
    },
    about: {
      heading: 'About me',
      paragraphs: [
        'I am Tomer Mayost, a senior independent software engineer with over 6 years of hands-on experience building production backend and cloud systems. I hold a B.Sc. in Computer Science from Tel-Hai College, summa cum laude and on the President’s Honor List, and a practical engineering diploma in electronics from Braude College, also with highest honors. Before going independent I worked at:',
        'During my degree I built Python automation tools in a student role at Mellanox, and lectured on electrical theory and electronics in Tel-Hai’s practical engineering program. A habit stayed with me from there: explaining complex things in plain language.',
        'Today I work remotely with businesses in Israel and worldwide, building systems end to end. Alongside client work, I maintain PDF2MuseScore (on the Microsoft Store) and the open-source Python library musicxml-instruments (on PyPI).',
      ],
      experience: [
        {
          company: 'Waycare (acquired by Rekor, NASDAQ)',
          text: 'Senior Backend Engineer. I designed and ran distributed cloud systems from architecture to production, owned reliability and monitoring, and mentored developers.',
        },
        {
          company: 'Bond',
          text: 'Lead Backend Developer and one of the first engineers. I built the server infrastructure from scratch on AWS and Kubernetes, including auth and permissions (Auth0) and communications (Twilio).',
        },
        {
          company: 'JFrog (NASDAQ)',
          text: 'Backend Developer on large-scale core products (Artifactory and Bintray) trusted by enterprises worldwide, held to strict security, testing, and reliability standards.',
        },
      ],
      photoAlt: 'Tomer Mayost',
    },
    faq: {
      heading: 'Frequently asked questions',
      items: [
        {
          question: 'What happens if I work with you solo and one day you are unavailable?',
          answer:
            'Every system is built on widely used, industry-standard technologies (no proprietary lock-in), with clean code, clear documentation, deployment instructions, and automated tests. Any experienced developer can step in and maintain it smoothly without depending on me.',
        },
        {
          question: 'Who owns the code and the data?',
          answer:
            'Your business data is always yours alone, and systems include full self-service data export at any time with no exit barriers. Code ownership and licensing are defined clearly upfront in the agreement.',
        },
        {
          question: 'How does pricing work, and what if requirements change mid-project?',
          answer:
            'Once the specification is approved, we agree on a fixed price for that approved scope — so there are no surprises, and overruns on approved scope are on me. Additions or changes that come up along the way are quoted upfront before any work begins, or saved for a later phase.',
        },
        {
          question: 'How long does it take to see something working?',
          answer:
            'Often during the specification phase itself, I build a clickable interactive prototype so you can feel the screens and flows before production code is written. During development, work ships in short milestones with working updates you can test.',
        },
        {
          question: 'Do you use AI tools? How do I know the code is reliable and secure?',
          answer:
            'Yes — AI tools accelerate routine code, screens, and tests. All architecture decisions, security checks, code reviews, and accountability remain strictly mine, backed by automated tests (85%+ core coverage) and integration checks. You get the speed without the fragility of a quick prototype.',
        },
        {
          question: 'What about data privacy, hosting region, and post-launch warranty?',
          answer:
            'I design around data minimization, strict role-based permissions, and tenant isolation, with EU cloud hosting and a Data Processing Agreement (DPA) when required. Launch includes a defined warranty period agreed upfront for bugs and spec mismatches, plus optional ongoing maintenance.',
        },
      ],
    },
    contact: {
      heading: 'Have something that needs building?',
      description: 'Send me a few lines about your business and what you need — I will get back to you to schedule a short, no-obligation intro call.',
      promptHint: 'Helpful to include: what your business does, what is slowing you down today, and your rough timeline.',
      emailSubject: 'Project inquiry — custom software',
    },
  },
  project: {
    backHome: 'All projects',
    breadcrumbAria: 'Breadcrumb',
    projectNavAria: 'Project navigation',
    summaryHeading: 'At a glance',
    viewCaseStudy: 'How it is built',
    publicBadge: 'Open source',
    privateBadge: 'Private project',
    flagshipBadge: 'Flagship',
    githubCta: 'View on GitHub',
    storeCta: 'Microsoft Store',
    liveCta: 'Project website',
    pypiCta: 'View on PyPI',
    problemHeading: 'The problem',
    architectureHeading: 'How it is built',
    diagramHeading: 'Architecture diagram',
    decisionsHeading: 'Decisions I made, and why',
    outcomesHeading: 'Outcomes',
    galleryHeading: 'Screenshots',
    demoData: 'Demo data',
    stackHeading: 'Technologies',
    privateNote: 'The code for this project is private. I can walk you through it on a call.',
    prevProject: 'Previous project',
    nextProject: 'Next project',
    openDiagramFull: 'Open full size',
    zoomImageAria: 'Inspect image larger',
    closeZoomAria: 'Close enlarged view',
    diagramScrollHint: 'Scroll sideways to see it all',
    contactTitle: 'Want something like this for your business?',
    contactDescription: 'Send me a few lines about what you need — I will get back to you to schedule a short, no-obligation intro call.',
    contactSubjectPrefix: 'Inquiry about a project like ',
  },
  actions: {
    emailMe: 'Email me',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied',
    copyEmailAria: 'Copy email address to clipboard',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    stackoverflow: 'Stack Overflow',
  },
  footer: {
    rights: 'Tomer Mayost',
  },
} as const;
