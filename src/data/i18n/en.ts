// Draft copy for the single client-facing landing page.
// Final wording is written in step 2 from Tomer's own answers.
export const en = {
  meta: {
    siteTitle: 'Tomer Mayost (תומר מיוסט) | Software for businesses',
    siteDescription:
      'Tomer Mayost (תומר מיוסט), freelance software developer. Management systems, web apps with accounts and payments, automations and AI tools for businesses. Built to high-tech standards, directly with the developer.',
  },
  nav: {
    services: 'What I build',
    work: 'Work',
    engineering: 'Under the hood',
    process: 'How we work',
    about: 'About',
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
      headline: 'Software for your business, built to high-tech standards.',
      headlineAccent: 'high-tech standards.',
      subheadline:
        'I spent years as a developer at companies like JFrog and Waycare. Now I build management systems, web apps with accounts and payments, automations and AI tools for businesses. You work directly with me, from the spec until the system is live.',
      primaryCta: 'Book a first call',
      secondaryCta: 'See the work',
      terminal: {
        title: 'release / your-business-system',
        command: '$ deploy --env production',
        checks: ['Automated tests passed', 'Security check', 'Backups configured', 'Error monitoring active', 'Clean, documented code'],
        live: 'System is live',
      },
      system: { users: 'Customers', app: 'App', data: 'Data', backup: 'Backup', monitoring: 'Monitoring', ok: 'OK' },
    },
    experience: {
      label: 'High-tech experience',
      companies: ['JFrog', 'Waycare', 'Bond', 'Mellanox'],
    },
    sectionLabels: {
      services: 'services',
      engineering: 'engineering',
      work: 'projects',
      testimonial: 'testimonial',
      process: 'process',
      about: 'about',
      contact: 'contact',
    },
    services: {
      heading: 'What I build',
      items: [
        {
          title: 'Business management systems',
          description: 'One system your whole team uses on desktop and phone, instead of spreadsheets and group chats.',
        },
        {
          title: 'Web apps with accounts and payments',
          description: 'Sign-up, permissions, subscriptions and billing, ready for real customers.',
        },
        {
          title: 'Connecting systems and automation',
          description: 'The tools you already use start talking to each other: data flows on its own, and nobody types it twice.',
        },
        {
          title: 'Data migrations',
          description: 'Moving from an old system to a new one, even when the data is messy: mapping, cleaning, and checking that every record landed in the right place.',
        },
        {
          title: 'Upgrading and fixing existing systems',
          description: 'A system that half works, is slow, or that nobody dares to touch anymore? I get into the code, fix it, improve it and add what’s missing.',
        },
        {
          title: 'AI tools',
          description: 'Language models where they genuinely save time, without a runaway monthly bill.',
        },
      ],
    },
    engineering: {
      heading: 'What is under the hood',
      paragraphs: [
        'Almost any system looks good in a demo. The difference shows six months later: when something breaks on a Friday night, when you need a new feature, when you have ten times the users.',
        'I build the part you do not see to the same standard I built systems at high-tech companies: automated tests, security, backups, error monitoring, and clean, documented code that is easy to maintain and extend.',
      ],
      xray: {
        layers: { interface: 'Interface', logic: 'Logic & validation', data: 'Data', services: 'Services', testing: 'Testing' },
        pause: 'Pause automatic project cycle',
        play: 'Resume automatic project cycle',
      },
      toolboxLabel: 'My toolbox',
      toolbox: [
        { group: 'Backend', items: ['Kotlin', 'Java', 'Python', 'Go', 'TypeScript'] },
        { group: 'Web', items: ['React', 'Next.js', 'Astro'] },
        { group: 'Data', items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL'] },
        { group: 'Cloud & infra', items: ['AWS', 'Docker', 'Kubernetes', 'Cloudflare', 'GitHub Actions'] },
        { group: 'AI', items: ['Claude', 'Gemini', 'OpenAI', 'Ollama', 'Antigravity'] },
      ],
    },
    work: {
      heading: 'Work',
      subheading: 'Products and systems I have built. Some are private, and I am happy to walk you through those on a call.',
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
          title: 'First call',
          description: 'Tell me about the business and what is missing. I ask a lot of questions.',
        },
        {
          title: 'Specification',
          description:
            'A document that sets out exactly what we build, and the price follows from it. If we go ahead, the spec is included. If not, you pay only for the spec.',
        },
        {
          title: 'Development, closely supported',
          description: 'I am available throughout, answer in detail, and document every stage so you always know where things stand.',
        },
        {
          title: 'Go live',
          description: 'The system launches, your team starts using it, and I stay available for fixes and improvements.',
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
    },
    about: {
      heading: 'About me',
      paragraphs: [
        'I am Tomer Mayost, with a B.Sc. in Computer Science from Tel-Hai College, summa cum laude and on the President’s Honor List, and a practical engineering diploma in electronics from Braude College, also with highest honors. Before going independent I worked at high-tech companies:',
        'During my degree I built Python automation tools in a student position at Mellanox, and lectured on electrical theory and electronics in Tel-Hai’s practical engineering program. A habit stayed with me from there: explaining complex things in plain language.',
        'Today I am independent and build systems for businesses. Alongside that I develop PDF2MuseScore, a free app for musicians on the Microsoft Store.',
      ],
      experience: [
        { company: 'Waycare', text: 'Senior backend engineer. I built systems from design to production, owned their reliability and monitoring, and mentored developers.' },
        { company: 'Bond', text: 'One of the first engineers at the startup. I built the server infrastructure from scratch, including integrations with services like Auth0 and Twilio.' },
        { company: 'JFrog', text: 'Development on a large-scale platform that many companies rely on, held to high security and reliability standards.' },
      ],
      photoAlt: 'Tomer Mayost',
    },
    contact: {
      heading: 'Have something that needs building?',
      description: 'Send me a few lines about your business and what is missing, and we will set up a call.',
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
