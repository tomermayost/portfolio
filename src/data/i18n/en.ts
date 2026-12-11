// Draft copy for the single client-facing landing page.
// Final wording is written in step 2 from Tomer's own answers.
export const en = {
  meta: {
    siteTitle: 'Tomer Mayost | Software for businesses',
    siteDescription:
      'Management systems, web apps with accounts and payments, automations and AI tools for businesses. Built to high-tech standards, directly with the developer.',
  },
  nav: {
    work: 'Work',
    process: 'How we work',
    about: 'About',
    contact: 'Get in touch',
    switchLangLabel: 'עברית',
    switchLangAria: 'החלף שפה לעברית',
    skipToContent: 'Skip to main content',
  },
  landing: {
    hero: {
      headline: 'Software for your business, built to high-tech standards.',
      subheadline:
        'I spent years as a developer at companies like JFrog and Waycare. Now I build management systems, web apps with accounts and payments, automations and AI tools for businesses. You work directly with me, from the spec until the system is live.',
      primaryCta: 'Book a first call',
      secondaryCta: 'See the work',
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
          title: 'Automations and integrations',
          description: 'Data moves on its own between the tools you already use, so nobody types it in twice.',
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
        'I build the part you do not see to the same standard I built systems at high-tech companies: automated tests, security, backups, error monitoring, and clean code any other developer can pick up. The code and the system belong to you.',
      ],
    },
    work: {
      heading: 'Work',
      subheading: 'Products and systems I have built. Some are private, and I am happy to walk you through those on a call.',
    },
    process: {
      heading: 'How we work',
      steps: [
        {
          title: 'First call',
          description: 'Tell me about the business and what is missing. I ask a lot of questions.',
        },
        {
          title: 'Specification',
          description:
            'A document that sets out exactly what we build, and the price follows from it. If we go ahead, the spec is included. If not, you pay only for it and keep it.',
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
        'I am Tomer Mayost, with a B.Sc. in Computer Science, summa cum laude. I worked as a backend developer at JFrog, Bond and Waycare, on systems that served real customers around the clock.',
        'Today I am independent and build systems for businesses. Alongside that I develop PDF2MuseScore, a free app for musicians on the Microsoft Store.',
      ],
      photoAlt: 'Tomer Mayost',
    },
    contact: {
      heading: 'Have something that needs building?',
      description: 'Send me a few lines about your business and what is missing, and we will set up a call.',
    },
  },
  project: {
    backHome: 'Back to home',
    viewCaseStudy: 'How it is built',
    publicBadge: 'Open Source / Public',
    privateBadge: 'Private project',
    flagshipBadge: 'Flagship',
    githubCta: 'View on GitHub',
    storeCta: 'Microsoft Store',
    liveCta: 'Project Website',
    problemHeading: 'Problem & Context',
    architectureHeading: 'System Architecture',
    diagramHeading: 'Architecture Diagram',
    decisionsHeading: 'Key Engineering Decisions & Trade-offs',
    outcomesHeading: 'Outcomes',
    galleryHeading: 'Screenshots',
    demoData: 'Demo data',
    stackHeading: 'Tech Stack',
    privateNote: 'The code for this project is private. I can walk you through it on a call.',
    prevProject: 'Previous Project',
    nextProject: 'Next Project',
    openDiagramFull: 'Open full size',
    diagramScrollHint: 'Scroll horizontally on mobile for full readability',
    contactTitle: 'Want something like this for your business?',
    contactDescription: 'Send me a few lines about what you need, and we will set up a call.',
  },
  actions: {
    emailMe: 'Email me',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  footer: {
    rights: 'Tomer Mayost',
  },
} as const;
