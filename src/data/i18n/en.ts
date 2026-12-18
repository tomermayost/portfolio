// Bilingual client-facing copy — English (LTR).
export const en = {
  meta: {
    siteTitle: 'Tomer Mayost (תומר מיוסט) | Software for businesses',
    siteDescription:
      'Tomer Mayost (תומר מיוסט), independent software engineer with 6+ years of hands-on experience (including JFrog, Waycare, and Bond). Custom management systems, web apps with accounts and payments, automations, and AI tools — built directly with the engineer.',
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
      headline: 'Software for your business, built to enterprise-grade standards.',
      headlineAccent: 'enterprise-grade standards.',
      subheadline:
        'Over 6 years of hands-on backend and cloud engineering experience, including JFrog, Waycare, and Bond. Today I build management systems, web apps with accounts and payments, automations, and AI tools for businesses. You work directly with me, from spec to launch.',
      primaryCta: 'Start a conversation',
      secondaryCta: 'See the work',
      metaLine: 'Short, no-obligation intro call · Fixed price for approved scope · Remote from Israel & worldwide',
      terminal: {
        title: 'release / your-business-system',
        command: '$ deploy --env production',
        checks: [
          'Automated tests passed',
          'Code review & security check',
          'Backups configured',
          'Monitoring & logging active',
          'Clean, documented code',
        ],
        live: 'System is live',
      },
      system: { users: 'Customers', app: 'App', data: 'Data', backup: 'Backup', monitoring: 'Monitoring', ok: 'OK' },
    },
    experience: {
      label: '6+ years · Including',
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
        },
        {
          title: 'Data migrations',
          description: 'Moving from an old system to a new one, even when the data is messy: mapping, cleaning, and checking that every record landed in the right place.',
          example: 'For example: consolidating scattered spreadsheets or a legacy database into a verified system.',
        },
        {
          title: 'Upgrading, fixing, and hardening systems',
          description:
            'A system that half works, is slow, or nobody dares touch — or a prototype built quickly (including with AI) that needs to hold up in production. I get into the code, harden security and tests, stabilize it, and add what is missing.',
          example: 'For example: fixing permissions and data models, adding automated tests, and removing recurring bugs.',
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
        'I use AI tools to speed up routine code, screens, and tests — while architecture, security, code review, and accountability stay entirely mine. Projects ship with automated tests, integration checks, and structured logging.',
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
          description: 'Tell me about your business, what is missing, and what is slowing you down today. I ask a lot of questions.',
        },
        {
          title: 'Spec & prototype',
          description:
            'A document detailing exactly what we will build — screens, permissions, data structure, cloud cost estimates, and when useful, a clickable prototype before writing production code. From that spec we set a fixed price for the approved scope. If we go ahead, the spec is included. If not, you pay only for the spec.',
        },
        {
          title: 'Phased build',
          description:
            'Work is broken into clear milestones, and you review working software at each stage. Changes outside the approved spec are quoted upfront before work starts.',
        },
        {
          title: 'Launch & support',
          description:
            'The system goes live with backups, monitoring, a brief team walkthrough, and a post-launch warranty period defined upfront in the agreement — plus optional ongoing support.',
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
      moreReferences: 'Additional references available on request.',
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
            'Your business data is always yours, and you can always get a full export with no exit barriers. Code ownership and licensing are defined clearly upfront in the agreement.',
        },
        {
          question: 'How does pricing work, and what if requirements change mid-project?',
          answer:
            'Once the specification is approved, we set a fixed price for that scope — no surprises. Additions or changes along the way are quoted upfront before work begins, or saved for a later phase.',
        },
        {
          question: 'How long does it take to see something working?',
          answer:
            'When useful, I build a clickable prototype during the specification phase so you can feel the screens and flows before production code is written. During development, work ships in short milestones with working updates you can test.',
        },
        {
          question: 'Do you use AI tools? How do I know the code is reliable and secure?',
          answer:
            'Yes, as an assistant for routine work. Every change that ships goes through my own architecture, manual code review, and automated tests — never unreviewed generated code.',
        },
        {
          question: 'What about data privacy, hosting region, and post-launch support?',
          answer:
            'I build around data minimization, role-based permissions, and choosing the hosting region as needed. Launch includes a warranty period agreed upfront, plus optional ongoing support.',
        },
      ],
    },
    contact: {
      heading: 'Have something that needs building?',
      description: 'Send me a few lines about your business and what you need, and we will set up a call.',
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
    contactDescription: 'Send me a few lines about what you need, and we will set up a call.',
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
