import {
  EducationSchema,
  ExperienceSchema,
  SiteContactSchema,
  SkillGroupSchema,
  type Education,
  type Experience,
  type SiteContact,
  type SkillGroup,
} from '@/lib/schema';

export const siteContact: SiteContact = SiteContactSchema.parse({
  name: {
    he: 'תומר מיוסט',
    en: 'Tomer Mayost',
  },
  email: 'tmayost@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/tomer-mayost/',
  githubUrl: 'https://github.com/tomermayost',
  stackoverflowUrl: 'https://stackoverflow.com/users/tomer-mayost',
  githubHandle: 'tomermayost',
  location: {
    he: 'ישראל (עבודה מרחוק ובינלאומית)',
    en: 'Israel (Remote & International)',
  },
});

export const careerTimeline: Experience[] = ExperienceSchema.array().parse([
  {
    company: {
      he: 'מפתח עצמאי — מערכות Backend, ענן ו-Micro-SaaS',
      en: 'Independent Backend & Cloud Systems Developer',
    },
    role: {
      he: 'ארכיטקט ומפתח Full-Stack / Backend',
      en: 'End-to-End SaaS & Systems Engineer',
    },
    period: {
      he: '2025 – היום',
      en: '2025 – Present',
    },
    summary: {
      he: 'תכנון, פיתוח והשקה מקצה לקצה של מוצרי תוכנה, מערכות SaaS עסקיות בעברית ובאנגלית ואפליקציות דסקטופ — עם בדיקות אוטומטיות מעל 85% כיסוי, CI/CD וארכיטקטורה מבוססת נתונים.',
      en: 'End-to-end architecture, development, and production shipping of SaaS web apps, desktop software, and open-source libraries with >=85% automated test coverage and CI/CD.',
    },
    highlights: {
      he: [
        'השקה ותחזוקה של PDF2MuseScore בחנות הרשמית של מיקרוסופט עם דיווח תקלות אוטומטי.',
        'בניית מערכות ווב מאובטחות ודו-לשוניות (Next.js, Astro, PostgreSQL/Supabase, Cloudflare).',
        'הנדסת מערכות משחק וסימולציה מורכבות ב-Godot 4.7 ושרתי ניתוב LLM ב-Go.',
      ],
      en: [
        'Shipped and actively maintain PDF2MuseScore on the Microsoft Store with automated bug reporting.',
        'Built secure bilingual SaaS applications (Next.js, Astro, PostgreSQL/Supabase, Cloudflare).',
        'Engineered fault-tolerant Go LLM routing infrastructure and tested Godot 4.7 game systems.',
      ],
    },
    tech: ['TypeScript', 'Next.js', 'Astro', 'Python', 'Go', 'PostgreSQL', 'Cloudflare', 'Playwright'],
  },
  {
    company: {
      he: 'Waycare (נרכשה ע"י Rekor, נאסד"ק)',
      en: 'Waycare (acquired by Rekor, NASDAQ)',
    },
    role: {
      he: 'Senior Backend Engineer',
      en: 'Senior Backend Engineer',
    },
    period: {
      he: '2022 – 2023',
      en: '2022 – 2023',
    },
    summary: {
      he: 'תכנון והפעלה של מערכות ענן מבוססות אירועים בסביבת ייצור עתירת נתונים, עם אחריות ישירה על זמינות, ביצועים וניטור תקלות בזמן אמת.',
      en: 'Designed and operated event-driven cloud SaaS services in high-throughput production environments with ownership of reliability and real-time observability.',
    },
    highlights: {
      he: [
        'פיתוח שירותי Backend מבוזרים על AWS עם Redis, PostGIS ו-DataDog.',
        'שיפור יציבות, זמני תגובה וניטור פרואקטיבי במערכות תעבורה חכמה.',
      ],
      en: [
        'Built distributed cloud backend services on AWS with Redis, PostGIS, and DataDog.',
        'Improved production reliability, latency, and proactive alerting across smart-mobility pipelines.',
      ],
    },
    tech: ['AWS', 'Redis', 'PostGIS', 'PostgreSQL', 'DataDog', 'Event-Driven Architecture'],
  },
  {
    company: {
      he: 'Bond',
      en: 'Bond',
    },
    role: {
      he: 'Lead Backend Developer',
      en: 'Lead Backend Developer',
    },
    period: {
      he: '2018 – 2019',
      en: '2018 – 2019',
    },
    summary: {
      he: 'הובלה והקמה מאפס של תשתיות השרתים, מנגנוני הזדהות והרשאות ואינטגרציות תקשורת בזמן אמת.',
      en: 'Architected and built core backend services from scratch on AWS/Kubernetes, owning authentication, RBAC, and real-time communications.',
    },
    highlights: {
      he: [
        'הקמת שירותי Backend מאפס על AWS ו-Kubernetes.',
        'תכנון ומימוש אימות והרשאות עם Auth0 ואינטגרציות הודעות וטלפוניה ב-Twilio.',
      ],
      en: [
        'Bootstrapped cloud backend architecture from scratch on AWS and Kubernetes.',
        'Implemented Auth0 authentication/authorization flows and Twilio messaging integrations.',
      ],
    },
    tech: ['AWS', 'Kubernetes', 'Auth0', 'Twilio', 'REST APIs'],
  },
  {
    company: {
      he: 'JFrog (נאסד"ק)',
      en: 'JFrog (NASDAQ)',
    },
    role: {
      he: 'Backend Developer — Artifactory & Bintray',
      en: 'Backend Developer — Artifactory & Bintray',
    },
    period: {
      he: '2016 – 2018',
      en: '2016 – 2018',
    },
    summary: {
      he: 'פיתוח שירותי ענן בקנה מידה רחב במוצרי הליבה Artifactory ו-Bintray תחת תקני אבטחה, בדיקות אוטומטיות ושחרור ארגוניים.',
      en: 'Developed large-scale cloud backend services for Artifactory and Bintray under strict enterprise security, automated testing, and release standards.',
    },
    highlights: {
      he: [
        'עבודה על שירותי SaaS בקנה מידה ארגוני עם דרישות אבטחה וזמינות גבוהות.',
        'תרבות הנדסית של בדיקות אוטומטיות, סקירות קוד ושחרורים מבוקרים.',
      ],
      en: [
        'Contributed to enterprise-scale SaaS services with high availability and security requirements.',
        'Practiced rigorous automated testing, code reviews, and controlled production releases.',
      ],
    },
    tech: ['Java', 'Cloud SaaS', 'Enterprise Security', 'Automated Testing', 'CI/CD'],
  },
  {
    company: {
      he: 'Mellanox',
      en: 'Mellanox',
    },
    role: {
      he: 'מפתח אוטומציה (התמחות)',
      en: 'Automation Developer (Internship)',
    },
    period: {
      he: 'טרום 2016',
      en: 'Pre-2016',
    },
    summary: {
      he: 'פיתוח כלי אוטומציה ובדיקות מערכת בסביבת חומרה-תוכנה עתירת ביצועים.',
      en: 'Built test automation tooling in a high-performance networking hardware/software environment.',
    },
    highlights: {
      he: ['בניית תשתיות בדיקה אוטומטיות ואמינות למערכות תקשורת.'],
      en: ['Developed reliable automated test suites for networking systems.'],
    },
    tech: ['Test Automation', 'Python', 'Linux'],
  },
]);

export const educationList: Education[] = EducationSchema.array().parse([
  {
    institution: {
      he: 'המכללה האקדמית תל-חי',
      en: 'Tel-Hai College',
    },
    degree: {
      he: 'תואר ראשון (B.Sc.) במדעי המחשב',
      en: 'B.Sc. in Computer Science',
    },
    honors: {
      he: 'בהצטיינות יתרה ומצטיין נשיא',
      en: "Summa Cum Laude & President's Excellence Award",
    },
  },
  {
    institution: {
      he: 'המכללה האקדמית להנדסה אורט בראודה',
      en: 'Braude College of Engineering',
    },
    degree: {
      he: 'הנדסאי אלקטרוניקה',
      en: 'Practical Engineer in Electronics',
    },
    honors: {
      he: 'בהצטיינות יתרה',
      en: 'Summa Cum Laude',
    },
  },
]);

export const skillGroups: SkillGroup[] = SkillGroupSchema.array().parse([
  {
    title: { he: 'Backend ושפות תכנות', en: 'Backend & Languages' },
    items: ['TypeScript', 'Python 3.11+', 'Go 1.22+', 'Node.js', 'GDScript', 'SQL', 'REST & Webhooks'],
  },
  {
    title: { he: 'Frontend וממשק משתמש', en: 'Frontend & UX' },
    items: ['Next.js 16', 'React 19', 'Astro', 'Tailwind CSS', 'RTL / i18n', 'WCAG 2.2 AA', 'PDF Generation'],
  },
  {
    title: { he: 'ענן, דאטה ותשתיות', en: 'Cloud, Data & Infrastructure' },
    items: ['PostgreSQL / PostGIS', 'Supabase & RLS', 'AWS & Kubernetes', 'Cloudflare Workers & D1', 'Redis', 'Docker', 'Prometheus & DataDog'],
  },
  {
    title: { he: 'איכות, אבטחה ואוטומציה', en: 'Quality, Security & Automation' },
    items: ['Playwright E2E', 'Vitest / Jest / Pytest', 'GdUnit4', 'GitHub Actions CI/CD', 'Auth0 / OAuth / OTP', 'Zod Validation'],
  },
]);
