// Draft copy for the single client-facing landing page.
// Final wording is written in step 2 from Tomer's own answers.
export const en = {
  meta: {
    siteTitle: 'Tomer Mayost | Software for small businesses',
    siteDescription:
      'Internal tools, web apps with accounts and payments, and automations for small businesses. You work directly with the developer.',
  },
  nav: {
    work: 'Work',
    process: 'How it works',
    about: 'About',
    contact: 'Get in touch',
    switchLangLabel: 'עברית',
    switchLangAria: 'החלף שפה לעברית',
    skipToContent: 'Skip to main content',
  },
  landing: {
    hero: {
      headline: 'I build the software your business actually needs.',
      subheadline:
        'Internal tools, web apps with accounts and payments, and automations that cut out manual work. After years building software at companies like JFrog and Waycare, I now work directly with business owners.',
      primaryCta: 'Tell me what you need',
      secondaryCta: 'See my work',
    },
    services: {
      heading: 'What we can build',
      items: [
        {
          title: 'Internal management system',
          description: 'One system your whole team uses, instead of spreadsheets and group chats.',
        },
        {
          title: 'Web app with accounts and payments',
          description: 'Sign-up, permissions and billing, ready for real customers from day one.',
        },
        {
          title: 'Automations and integrations',
          description: 'Data flows between the tools you already use, so nobody types it in twice.',
        },
        {
          title: 'AI-powered tools',
          description: 'Language models only where they genuinely save time, with costs kept in check.',
        },
      ],
    },
    work: {
      heading: 'Work',
      subheading: 'Some projects are private. I am happy to walk you through those on a call.',
    },
    process: {
      heading: 'How it works',
      steps: [
        {
          title: 'First call',
          description: 'Tell me what is getting in the way and what you would like to happen. Free, no commitment.',
        },
        {
          title: 'Written proposal',
          description: 'What we build, what it costs and when it is ready. Open questions get settled before work starts.',
        },
        {
          title: 'Built in stages',
          description: 'Every week or two you see something working and can adjust the direction.',
        },
        {
          title: 'Handover and support',
          description: 'The code and the system are yours. I stay available for fixes and improvements.',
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
        'I am Tomer, a software developer with a CS degree and years of work at tech companies including JFrog, Bond and Waycare.',
        'Today I build systems for small and mid-sized businesses, alongside products of my own like PDF2MuseScore on the Microsoft Store.',
      ],
      photoAlt: 'Tomer Mayost',
    },
    contact: {
      heading: 'Have something that needs building?',
      description: 'Send me a few lines about your business and what is missing. I reply within one business day.',
    },
  },
  project: {
    backHome: 'Back to home',
    viewCaseStudy: 'Details',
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
    stackHeading: 'Tech Stack',
    privateNote: 'The code for this project is private. I can walk you through it on a call.',
    prevProject: 'Previous Project',
    nextProject: 'Next Project',
    openDiagramFull: 'Open full size',
    diagramScrollHint: 'Scroll horizontally on mobile for full readability',
    contactTitle: 'Want something like this for your business?',
    contactDescription: 'Send me a few lines about what you need and we will set up a short call.',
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
