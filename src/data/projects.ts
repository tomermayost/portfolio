import { ProjectSchema, type Project } from '@/lib/schema';

const rawProjects: Project[] = [
  {
    slug: 'pdf2musescore',
    name: 'PDF2MuseScore',
    visibility: 'public',
    status: {
      he: 'זמין בחנות של מיקרוסופט · גרסה 0.7.2',
      en: 'On the Microsoft Store · v0.7.2',
    },
    category: {
      he: 'תוכנה לווינדוס',
      en: 'Windows app',
    },
    tagline: {
      he: 'ממיר תווים מקובץ PDF או מתמונה לקובץ שאפשר לערוך ב־MuseScore. חינמי, ועובד בלי אינטרנט.',
      en: 'Turns sheet music from a PDF or a photo into a file you can edit in MuseScore. Free, and works offline.',
    },
    summary: {
      he: 'תוכנת Windows 10/11 עצמאית שפורסמה בחנות הרשמית של מיקרוסופט, הממירה פרטיטורות תווים (תפקיד יחיד, אצווה מרובת תפקידים ופרטיטורת מנצח מלאה) בעזרת בינה מלאכותית מקומית ללא ענן וללא חשבון.',
      en: 'Standalone Windows 10/11 desktop app published on the Microsoft Store that converts single parts, batch parts, and full conductor scores using local AI optical music recognition with zero cloud lock-in.',
    },
    problem: {
      he: 'מוזיקאים, מנצחים ומורים נתקעים עם קובצי PDF סרוקים בלי דרך אמינה, חינמית ופרטית להמיר אותם לקובצי MuseScore 4 עריכים. פתרונות קיימים דורשים העלאה לענן, התקנות מסובכות של Python/Java או נכשלים בפרטיטורות מרובות כלים.',
      en: 'Musicians, conductors, and educators frequently need to edit scanned PDF scores in MuseScore 4, yet existing tools require cloud uploads, complex Python/Java runtimes, or break on multi-instrument full scores.',
    },
    architecture: {
      he: 'צנרת עיבוד מקומית ב-Python 3.11+: רינדור עמודים ב-400 DPI עם pypdfium2, זיהוי תווים מקומי ב-homr (CPU) ו-RapidOCR ארוז אופליין, פענוח כלי נגינה וטרנספוזיציות דרך ספריית musicxml-instruments, בניית MusicXML / .mscz, ומערכת דיווח באגים Opt-in דרך Cloudflare Worker ישירות ל-GitHub Issues.',
      en: 'Local Python 3.11+ pipeline: 400 DPI rendering via pypdfium2, CPU-based local OMR via homr paired with bundled offline RapidOCR weights, semantic instrument/transposition resolution via musicxml-instruments, MusicXML/.mscz packaging, and opt-in bug reporting via Cloudflare Worker to GitHub Issues.',
    },
    decisions: {
      he: [
        'אריזת משקלי RapidOCR אופליין ושימוש ב-Windows CryptoAPI truststore עם fallback ל-certifi — פתרון שורש לתקלות רשת ותעודות TLS אצל משתמשים חדשים ב-Windows 10/11.',
        'חילוץ לוגיקת פענוח כלי הנגינה לספריית Python עצמאית בקוד פתוח (musicxml-instruments) לבדיקה מבודדת ומניעת דופליקציה.',
        'מנגנון דיווח באגים מבוסס Cloudflare Worker עם אימות SHA-256 ואנונימיזציה — אפס חשיפת טוקנים באפליקציית הלקוח.',
        'אכיפת בדיקות אינטגרציה E2E אמיתיות על פרטיטורות מרובות עמודים (באך, West Side Story וקוראלים) לצד כיסוי יחידה מעל 90%.',
      ],
      en: [
        'Bundled offline RapidOCR weights and adopted native Windows CryptoAPI truststore with certifi fallback to eliminate first-launch TLS/network failures on fresh Windows 10/11 PCs.',
        'Extracted instrument resolution and transposition rules into a clean standalone open-source package (musicxml-instruments) for isolated verification.',
        'Built an opt-in Cloudflare Worker bug-reporting bridge to GitHub Issues with SHA-256 verified downloads and zero embedded client secrets.',
        'Enforced real E2E score integration suites (Bach, West Side Story, multi-piece chorales) alongside >90% unit test coverage.',
      ],
    },
    outcomes: {
      he: [
        'פורסם וזמין להורדה בחנות הרשמית של מיקרוסופט (Microsoft Store, v0.7.2).',
        '136 קומיטים, 55 קובצי בדיקות אוטומטיות וכיסוי קוד מעל 90% ביחידות + אינטגרציה.',
        'תמיכה ב-3 מצבי המרה (תפקיד יחיד, אצווה מרובת תפקידים ופרטיטורת מנצח מלאה) עם שמירת חזרות, טמפו וכלי הקשה ללא סולם.',
      ],
      en: [
        'Published and actively maintained on the official Microsoft Store (v0.7.2).',
        '136 commits, 55 automated test files, >90% unit test coverage plus full E2E integration tests.',
        'Supports Single Part, Multiple Parts (Batch), and Full Conductor Score conversion with repeats, mid-piece tempo, and keyless Timpani preservation.',
      ],
    },
    stack: ['Python 3.11+', 'homr OMR', 'RapidOCR', 'pypdfium2', 'musicxml-instruments', 'Cloudflare Workers', 'Pytest', 'GitHub Actions'],
    filterTags: ['Python', 'Backend & SaaS', 'Open Source'],
    metrics: [
      { value: 'v0.7.2', label: { he: 'Microsoft Store', en: 'Microsoft Store' } },
      { value: '136', label: { he: 'קומיטים', en: 'Commits' } },
      { value: '55', label: { he: 'קובצי טסט', en: 'Test Files' } },
      { value: '>90%', label: { he: 'כיסוי בדיקות', en: 'Unit Coverage' } },
    ],
    diagramSrc: '/images/diagrams/pdf2musescore-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של PDF2MuseScore: קלט PDF, רינדור 400 DPI, מנוע homr + RapidOCR אופליין, musicxml-instruments ופלט MuseScore 4',
      en: 'PDF2MuseScore architecture diagram: PDF input, 400 DPI rendering, homr OMR + offline RapidOCR, musicxml-instruments, and MuseScore 4 output',
    },
    media: [
      {
        src: '/images/projects/pdf2musescore/ui-dark.png',
        alt: {
          he: 'ממשק אפליקציית PDF2MuseScore במצב כהה',
          en: 'PDF2MuseScore desktop application interface in dark mode',
        },
        caption: {
          he: 'ממשק דסקטופ נקי (Dark Mode) — גרירת PDF ובחירת מצב המרה בלי שורת פקודה',
          en: 'Clean desktop UI (Dark Mode) — drag-and-drop PDF conversion with zero CLI friction',
        },
      },
      {
        src: '/images/projects/pdf2musescore/ui-light.png',
        alt: {
          he: 'ממשק אפליקציית PDF2MuseScore במצב בהיר',
          en: 'PDF2MuseScore desktop application interface in light mode',
        },
        caption: {
          he: 'ממשק דסקטופ במצב בהיר (Light Mode) עם תצוגה מקדימה ובחירת תפקידים',
          en: 'Light Mode desktop interface with live score preview and conversion presets',
        },
      },
      {
        src: '/images/projects/pdf2musescore/before-after-bach.png',
        alt: {
          he: 'השוואת לפני ואחרי של פרטיטורת באך ב-PDF2MuseScore',
          en: 'Before and after conversion comparison of a Bach score in PDF2MuseScore',
        },
        caption: {
          he: 'השוואת מקור PDF מול תוצאת MuseScore 4 — פרטיטורת באך',
          en: 'Original PDF vs. converted MuseScore 4 output — Bach cello suite',
        },
      },
      {
        src: '/images/projects/pdf2musescore/before-after-fullscore.png',
        alt: {
          he: 'השוואת לפני ואחרי של פרטיטורת מנצח מלאה ב-PDF2MuseScore',
          en: 'Before and after conversion comparison of a full conductor score in PDF2MuseScore',
        },
        caption: {
          he: 'Full Score Mode — זיהוי שמות כלים, טרנספוזיציות וסנכרון תיבות מרובות כלים',
          en: 'Full Score Mode — multi-instrument label detection, transpositions, and synchronized measures',
        },
      },
    ],
    links: {
      repoUrl: 'https://github.com/tomermayost/pdf2musescore',
      storeUrl: 'https://apps.microsoft.com/detail/9N6NCBWM3BHT',
      liveUrl: 'https://tomermayost.github.io/pdf2musescore/',
    },
    audiences: {
      freelance: {
        tier: 'flagship',
        order: 1,
        pitch: {
          he: 'הפרויקט שלי לקהילת המוזיקאים. מורידים מהחנות, מכניסים תווים סרוקים ומקבלים קובץ עריך. כל העיבוד קורה על המחשב של המשתמש, בלי להעלות כלום לענן.',
          en: 'My project for the music community. Download it from the store, drop in scanned sheet music and get an editable file. Everything runs on the user’s own computer, nothing is uploaded.',
        },
      },
      employers: {
        tier: 'flagship',
        order: 1,
        pitch: {
          he: 'מערכת דסקטופ וצנרת עיבוד AI מקומית ב-Python עם >90% כיסוי בדיקות, אריזת Windows Store, ו-Cloudflare Worker לדיווח תקלות.',
          en: 'Production Python desktop app & local AI OMR pipeline with >90% coverage, Microsoft Store packaging, and Cloudflare Worker telemetry.',
        },
      },
    },
  },
  {
    slug: 'ai-smart-router',
    name: 'AI Smart Router',
    visibility: 'private',
    status: {
      he: 'מערכת שלמה',
      en: 'Complete system',
    },
    category: {
      he: 'תשתית AI',
      en: 'AI infrastructure',
    },
    tagline: {
      he: 'שולח בקשות AI למחשב מקומי כשיש בו מקום, ולענן רק כשצריך. כך משלמים פחות.',
      en: 'Sends AI requests to a local machine when it has room, and to the cloud only when needed, so you pay less.',
    },
    summary: {
      he: 'שכבת ניתוב ארגונית ב-Go 1.22+ עם דשבורד React/Vite, ניטור GPU חי (nvidia-smi), מעבר אוטומטי לענן ללא השבתה (Failover), התאוששות באמצע Streaming ואינטגרציית Prometheus.',
      en: 'Enterprise-grade Go 1.22+ inference router paired with a React/Vite operations dashboard featuring live nvidia-smi GPU telemetry, zero-downtime cloud failover, mid-stream context recovery, and Prometheus metrics.',
    },
    problem: {
      he: 'ארגונים המריצים מודלי AI משלמים ביוקר על API בענן גם כשיש להם GPU מקומי פנוי, אך חומרה מקומית קורסת או מתמלאת בעומס — מה שגורם לשגיאות אצל המשתמשים באמצע תשובה.',
      en: 'Teams running LLM workloads overpay for cloud APIs when local GPUs sit idle, yet local inference saturates or drops mid-stream under load — breaking user-facing responses.',
    },
    architecture: {
      he: 'מנוע ניתוב ב-Go המאזין לטלמטריית GPU חיה (ניצולת, VRAM, הספק) ובדיקות בריאות עמוקות (Ollama / OpenAI / Groq), בוחר מקומי-קודם ועובר שקוף לענן בעומס מעל 80% או כשל, כולל שחזור הקשר באמצע Stream, Docker Compose, Prometheus ודשבורד ניהול React/Vite עם Hot Config ו-API Playground.',
      en: 'Go routing engine polling live GPU telemetry (utilization, VRAM, power) and deep provider health endpoints (Ollama, OpenAI, Groq); routes local-first and fails over seamlessly above 80% load or on error with mid-stream context stitching, Prometheus observability, Docker packaging, and a React/Vite live dashboard with hot config and API Playground.',
    },
    decisions: {
      he: [
        'בחירה ב-Go למנוע הפרוקסי לצריכת זיכרון מינימלית, concurrency טבעי ו-streaming latency נמוך, לצד React/Vite לדשבורד העשיר.',
        'מימוש Streaming Recovery: זיהוי נפילה באמצע תשובה מוזרמת והשלמת ההקשר אוטומטית דרך ספק הענן בלי שהלקוח יראה שגיאה.',
        'בדיקות בריאות עמוקות (Deep Health Checks) מול נקודות קצה אמיתיות של הספקים ולא רק Ping בסיסי.',
        'הוספת Hot Config Validation ו-API Playground מתוך הממשק לצמצום טעויות תפעול.',
      ],
      en: [
        'Chose Go for the proxy core to achieve minimal memory overhead, native concurrency, and low streaming latency, paired with React/Vite for rich real-time controls.',
        'Engineered mid-stream recovery: detects provider drops mid-generation and transparently stitches context onto a cloud fallback.',
        'Implemented deep provider health checks (/api/tags, /v1/models) rather than shallow socket pings.',
        'Built live hot-config validation and an interactive API Playground directly into the operations UI.',
      ],
    },
    outcomes: {
      he: [
        '24 קומיטים ממוקדים ו-22 קובצי בדיקות אוטומטיות לכיסוי מנוע הניתוב, בדיקות הבריאות והדשבורד.',
        'הפחתת עלויות API בעזרת Local-First Routing תוך שמירה על זמינות רציפה דרך Cloud Failover.',
        'חבילת Docker + Prometheus מוכנה להרצה וניטור בסביבת ייצור.',
      ],
      en: [
        '24 focused commits and 22 automated test files covering routing logic, health checks, and dashboard flows.',
        'Reduces cloud LLM spend via local-first routing while preserving continuous uptime through automated cloud failover.',
        'Containerized with Docker Compose and Prometheus metrics out of the box.',
      ],
    },
    stack: ['Go 1.22+', 'React', 'Vite', 'Ollama', 'OpenAI / Groq APIs', 'Prometheus', 'Docker', 'nvidia-smi'],
    filterTags: ['Go & Infra', 'Backend & SaaS'],
    metrics: [
      { value: 'Go 1.22+', label: { he: 'מנוע פרוקסי', en: 'Proxy Core' } },
      { value: '22', label: { he: 'קובצי טסט', en: 'Test Files' } },
      { value: '0-Downtime', label: { he: 'Cloud Failover', en: 'Cloud Failover' } },
      { value: 'Live GPU', label: { he: 'טלמטריית VRAM', en: 'VRAM Telemetry' } },
    ],
    diagramSrc: '/images/diagrams/ai-smart-router-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של AI Smart Router: לקוחות, נתב Go חכם, GPU מקומי עם טלמטריה, גיבוי ענן OpenAI/Groq, Prometheus ודשבורד React',
      en: 'AI Smart Router architecture diagram: clients, Go smart router, local GPU with telemetry, cloud failover OpenAI/Groq, Prometheus, and React dashboard',
    },
    media: [
      {
        src: '/images/projects/ai-smart-router/dashboard-desktop.webp',
        alt: { he: 'לוח הבקרה: כמה נחסך, איזה חלק מהתנועה רץ מקומית ועומס כרטיס המסך', en: 'Dashboard: money saved, share of local traffic and GPU load' },
        caption: { he: 'לוח הבקרה: כמה נחסך, איזה חלק מהתנועה רץ מקומית ועומס כרטיס המסך', en: 'Dashboard: money saved, share of local traffic and GPU load' },
        demo: true,
      },
      {
        src: '/images/projects/ai-smart-router/logs-desktop.webp',
        alt: { he: 'יומן בקשות: זרם שנפל באמצע ממשיך אצל ספק ענן בלי שהמשתמש מרגיש', en: 'Request log: a stream that drops mid-way continues on a cloud provider unnoticed' },
        caption: { he: 'יומן בקשות: זרם שנפל באמצע ממשיך אצל ספק ענן בלי שהמשתמש מרגיש', en: 'Request log: a stream that drops mid-way continues on a cloud provider unnoticed' },
        demo: true,
      },
      {
        src: '/images/projects/ai-smart-router/provider-chain-desktop.webp',
        alt: { he: 'סדר העדיפויות בין המחשב המקומי לספקי הענן', en: 'Priority order between the local machine and cloud providers' },
        caption: { he: 'סדר העדיפויות בין המחשב המקומי לספקי הענן', en: 'Priority order between the local machine and cloud providers' },
        demo: true,
      },
    ],
    links: {},
    audiences: {
      freelance: {
        tier: 'secondary',
        order: 6,
        pitch: {
          he: 'לעסקים שמשתמשים הרבה במודלי שפה. המערכת בודקת כל הזמן כמה עמוס המחשב המקומי, ועוברת לספק ענן כשיש עומס או תקלה, בלי שהמשתמש ירגיש.',
          en: 'For businesses that use language models heavily. It keeps checking how busy the local machine is and switches to a cloud provider on load or failure, without users noticing.',
        },
      },
      employers: {
        tier: 'flagship',
        order: 2,
        pitch: {
          he: 'שרת פרוקסי עמיד לתקלות ב-Go עם Local-First GPU telemetry, mid-stream failover recovery, Prometheus ודשבורד React/Vite.',
          en: 'Fault-tolerant Go LLM proxy with live GPU telemetry, mid-stream failover recovery, Prometheus metrics, and React/Vite dashboard.',
        },
      },
    },
  },
  {
    slug: 'core-surge',
    name: 'Core Surge',
    visibility: 'private',
    status: {
      he: 'בפיתוח, בדרך ל־Steam',
      en: 'In development, heading to Steam',
    },
    category: {
      he: 'משחק',
      en: 'Game',
    },
    tagline: {
      he: 'משחק אסטרטגיה מהיר ב־Godot, עם סימולציה אוטומטית שבודקת שהוא מאוזן.',
      en: 'A fast strategy game in Godot, with an automated simulation that checks the balance.',
    },
    summary: {
      he: 'משחק אקשן-אסטרטגיה בריצות אינטנסיביות של 60–90 שניות: הגנת ליבה 360°, 3 יכולות אקטיביות עם שיידרים מותאמים, 24 Boons עם תצוגות אנימציה חיות, עץ מיומנויות של 43 צמתים וסימולטור איזון אוטומטי.',
      en: 'High-tempo 60–90s run tower defense roguelite featuring 360-degree Reactor Core defense, 3 active abilities with custom GLSL shaders, 24 animated-preview Boons, a 43-node Constellation Skill Tree, and a headless balance simulator.',
    },
    problem: {
      he: 'משחקי אינדי רבים סובלים מקוד ספגטי, חוסר איזון מתמטי ורגרסיות שקשה לזהות ידנית. המטרה הייתה להנדס משחק שלם ומלוטש תוך החלת משמעת הנדסית של מערכות ייצור.',
      en: 'Indie games frequently suffer from tightly coupled state, fragile math balance, and untestable regressions. The goal was to build a polished commercial-grade roguelite using production software engineering discipline.',
    },
    architecture: {
      he: 'הפרדה מלאה בין לוגיקת הדומיין (Core/Simulation) לבין שכבת התצוגה (Godot 4.7.2 GL Compatibility, שיידרים וקטוריים ו-VFX פרוצדורלי), מערכת לוגינג מובנית, סימולטור Headless שמריץ מאות ריצות אוטומטיות למדידת איזון, ומערך בדיקות GdUnit4 עם כיסוי מעל 85%.',
      en: 'Clean separation between pure simulation/domain logic and presentation (Godot 4.7.2 GL Compatibility, custom shaders, procedural SVG/VFX), structured logging autoload, headless Monte-Carlo balance runner executing hundreds of simulated runs, and a GdUnit4 test suite enforcing >=85% coverage.',
    },
    decisions: {
      he: [
        'מדיניות קשיחה של Zero Generative AI Assets — כל האייקונים, השיידרים, האנימציות וה-VFX מהונדסים קודית/וקטורית לזהות ויזואלית חדה ואחידה.',
        'בניית Headless Balance Simulator המאפשר לבחון 500+ ריצות על פני פרופילי שחקן שונים לפני כל שינוי מספרי.',
        'אכיפת >=85% כיסוי בדיקות אוטומטיות ב-GdUnit4 גם בפרויקט משחק — מונע שבירה של נוסחאות נזק, עץ מיומנויות ושמירה/טעינה.',
        'התאמה לקצבי רענון גבוהים (144Hz), נגישות, תמיכה בבקר (Controller) ו-Onboarding דיאגטי של 10–15 שניות.',
      ],
      en: [
        'Strict Zero Generative AI Assets policy — all icons, shaders, and VFX are procedurally or vector-engineered for a cohesive geometric identity.',
        'Built a headless simulation runner evaluating 500+ full runs across player skill profiles to validate progression math objectively.',
        'Enforced >=85% automated GdUnit4 test coverage across core formulas, skill tree state, save/load, and progression.',
        'Engineered 144Hz frame-rate independence, accessibility options, full controller support, and 10–15s diegetic onboarding.',
      ],
    },
    outcomes: {
      he: [
        '169 קומיטים, 414 קובצי קוד ו-141 קובצי בדיקות אוטומטיות בגרסת v0.5.0-rc1.',
        '43 צמתים בעץ המיומנויות, 24 Boons ייחודיים, 3 יכולות אקטיביות, בוסים ורקעי סקטור דינמיים.',
        'זמינות דמו שחיק מלא ותהליך QA וביקורת משחקיות שיטתי בדרך להשקה ב-Steam.',
      ],
      en: [
        '169 commits, 414 code files, and 141 automated test files at v0.5.0-rc1.',
        '43-node Constellation Skill Tree, 24 unique Boons, 3 active abilities, multi-phase bosses, and dynamic sector backgrounds.',
        'Playable Windows demo build backed by systematic playtest and balance simulation loops toward Steam v1.0.',
      ],
    },
    stack: ['Godot 4.7.2', 'GDScript', 'GLSL Shaders', 'GdUnit4', 'Procedural SVG/VFX', 'Headless Simulation', 'PowerShell CI'],
    filterTags: ['Systems & Game Dev'],
    metrics: [
      { value: '169', label: { he: 'קומיטים', en: 'Commits' } },
      { value: '414', label: { he: 'קובצי קוד', en: 'Code Files' } },
      { value: '141', label: { he: 'קובצי טסט', en: 'Test Files' } },
      { value: 'v0.5.0', label: { he: 'דמו שחיק', en: 'Playable Demo' } },
    ],
    diagramSrc: '/images/diagrams/core-surge-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של Core Surge: ליבת סימולציה מופרדת, יכולות, Boons, עץ 43 צמתים, שכבת שיידרים ו-GdUnit4',
      en: 'Core Surge architecture diagram: decoupled simulation core, abilities, Boons, 43-node skill tree, procedural shader layer, and GdUnit4 verification',
    },
    media: [
      {
        src: '/images/projects/core-surge/gameplay-comms-alert-desktop.webp',
        alt: { he: 'משחק בפעולה', en: 'Gameplay' },
        caption: { he: 'משחק בפעולה', en: 'Gameplay' },
      },
      {
        src: '/images/projects/core-surge/skill-tree-desktop.webp',
        alt: { he: 'עץ הכישורים', en: 'The skill tree' },
        caption: { he: 'עץ הכישורים', en: 'The skill tree' },
      },
      {
        src: '/images/projects/core-surge/main-menu-desktop.webp',
        alt: { he: 'תפריט ראשי', en: 'Main menu' },
        caption: { he: 'תפריט ראשי', en: 'Main menu' },
      },
    ],
    links: {},
    audiences: {
      freelance: {
        tier: 'secondary',
        order: 5,
        pitch: {
          he: 'פרויקט אישי שבו כל חוק במשחק נבדק אוטומטית, ומאות משחקים מדומים רצים כדי לוודא שהוא לא קל מדי ולא קשה מדי.',
          en: 'A personal project where every game rule is tested automatically, and hundreds of simulated runs check it is neither too easy nor too hard.',
        },
      },
      employers: {
        tier: 'flagship',
        order: 3,
        pitch: {
          he: 'מערכת משחקים רחבת היקף (414 קובצי קוד, 141 טסטים ב-GdUnit4) עם הפרדת סימולציה-תצוגה וסימולטור איזון אוטומטי.',
          en: 'Large-scale Godot 4.7 systems project (414 code files, 141 GdUnit4 tests) with decoupled simulation and headless balance verification.',
        },
      },
    },
  },
  {
    slug: 'handover-protocol',
    name: 'HandOverProtocol',
    visibility: 'private',
    status: {
      he: 'מוכן להשקה',
      en: 'Ready to launch',
    },
    category: {
      he: 'מוצר מנויים',
      en: 'Subscription product',
    },
    tagline: {
      he: 'דרך בטוחה למסור סיסמאות ללקוח, עם תאריך תפוגה ואישור מסירה ב־PDF.',
      en: 'A safe way to hand passwords over to a client, with an expiry date and a PDF receipt.',
    },
    summary: {
      he: 'מוצר SaaS מלא להחלפת שליחת סיסמאות במייל או ב-Slack: יצירת מסירה מוגבלת בזמן, עמוד איסוף מאובטח, הפקת תעודת PDF חתומה, אימות Google, סליקת מנויים ב-Lemon Squeezy וביקורת נגישות WCAG 2.2 AA.',
      en: 'Full-stack SaaS replacing insecure password sharing over email/Slack: expiring secret handovers, dedicated claim flow, generated PDF proof certificates, Google Sign-In, Lemon Squeezy subscription webhooks, and WCAG 2.2 AA accessibility compliance.',
    },
    problem: {
      he: 'סוכנויות, פרילנסרים וצוותי IT מעבירים פרטי גישה קריטיים במייל או בוואטסאפ — ללא תיעוד מסירה, ללא תפוגה וללא ביקורת.',
      en: 'Agencies, freelancers, and IT teams routinely pass critical credentials over email or chat with no expiration, audit trail, or formal proof of receipt.',
    },
    architecture: {
      he: 'Next.js 16 (App Router + Server Actions) ו-React 19 מעל Supabase (PostgreSQL + Auth + Migrations), אימות קלט קשיח ב-Zod, הפקת תעודות PDF ב-React-PDF, מיילים טרנזקציונליים ב-Resend, ניהול מנויים ו-Webhooks ב-Lemon Squeezy, ו-CI/CD מבוסס Git-Flow.',
      en: 'Next.js 16 (App Router + Server Actions) and React 19 over Supabase (PostgreSQL + Auth + migrations), Zod validation, @react-pdf/renderer certificates, Resend transactional emails, Lemon Squeezy subscription webhooks, and Git-Flow CI/CD.',
    },
    decisions: {
      he: [
        'ניהול Webhooks נקי ומאומת ב-Lemon Squeezy (subscription_created, updated, cancelled) תוך שימוש חוזר ב-Admin Client אחד בלי שכפול קוד.',
        'תכנון מסלול Claim מאובטח עם מדיניות תפוגה ברורה, הגנת פרטיות והפקת תעודת PDF רשמית לתיעוד המסירה.',
        'השלמת מעטפת מוצר מלאה: עמודי תמחור, מדיניות פרטיות, Subprocessors, מצב כהה/בהיר וביקורת נגישות WCAG 2.2 AA.',
        'ארגון כל בדיקות היחידה והאינטגרציה תחת חבילת test ייעודית עם Jest + React Testing Library.',
      ],
      en: [
        'Implemented lean, verified Lemon Squeezy webhooks (subscription_created, updated, cancelled) reusing a single shared admin client.',
        'Designed a strict claim-and-expiration flow generating formal PDF proof certificates for client handover audits.',
        'Completed full SaaS readiness: pricing tiers, legal & subprocessors pages, dark/light theme support, and WCAG 2.2 AA accessibility audit.',
        'Structured unit and integration tests in a dedicated test package using Jest and React Testing Library.',
      ],
    },
    outcomes: {
      he: [
        '92 קומיטים (36+ PRs ב-Git-Flow), 111 קובצי קוד ו-31 קובצי בדיקות אוטומטיות.',
        'תהליך SaaS שלם מקצה לקצה: כניסה עם Google, יצירת מסירה, תפוגה, PDF, מנויים ותאימות נגישות.',
      ],
      en: [
        '92 commits (36+ Git-Flow PRs), 111 code files, and 31 automated test files.',
        'End-to-end SaaS lifecycle complete: Google OAuth, secret handover & expiration, PDF certificates, subscription billing, and WCAG 2.2 AA.',
      ],
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Supabase', 'Lemon Squeezy', 'React-PDF', 'Resend', 'Zod', 'Jest'],
    filterTags: ['TypeScript & Web', 'Backend & SaaS'],
    metrics: [
      { value: '92', label: { he: 'קומיטים', en: 'Commits' } },
      { value: '31', label: { he: 'קובצי טסט', en: 'Test Files' } },
      { value: 'WCAG AA', label: { he: 'ביקורת נגישות', en: 'Accessibility Audit' } },
      { value: 'PDF + Billing', label: { he: 'SaaS מלא', en: 'Full SaaS Stack' } },
    ],
    diagramSrc: '/images/diagrams/handover-protocol-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של HandOverProtocol: שליחת סוד מוצפן, תפוגה, עמוד Claim, הפקת תעודת PDF, Resend ו-Lemon Squeezy',
      en: 'HandOverProtocol architecture diagram: encrypted secret link, expiration, claim flow, PDF certificate generation, Resend, and Lemon Squeezy webhooks',
    },
    media: [
      {
        src: '/images/projects/handover-protocol/landing-desktop.webp',
        alt: { he: 'עמוד הבית של המוצר', en: 'Product home page' },
        caption: { he: 'עמוד הבית של המוצר', en: 'Product home page' },
      },
      {
        src: '/images/projects/handover-protocol/new-handover-form-desktop.webp',
        alt: { he: 'יצירת מסירה חדשה: שם הפרויקט, הלקוח והסיסמאות', en: 'Creating a handover: project, client and the credentials' },
        caption: { he: 'יצירת מסירה חדשה: שם הפרויקט, הלקוח והסיסמאות', en: 'Creating a handover: project, client and the credentials' },
      },
      {
        src: '/images/projects/handover-protocol/vault-created-desktop.webp',
        alt: { he: 'קישור חד־פעמי שנשלח ללקוח', en: 'A one-time link to send the client' },
        caption: { he: 'קישור חד־פעמי שנשלח ללקוח', en: 'A one-time link to send the client' },
      },
      {
        src: '/images/projects/handover-protocol/client-claim-desktop.webp',
        alt: { he: 'הצד של הלקוח: אישור קבלה לפני שהסיסמאות נחשפות', en: 'The client side: confirming receipt before credentials are revealed' },
        caption: { he: 'הצד של הלקוח: אישור קבלה לפני שהסיסמאות נחשפות', en: 'The client side: confirming receipt before credentials are revealed' },
      },
      {
        src: '/images/projects/handover-protocol/landing-mobile.webp',
        alt: { he: 'עמוד הבית בטלפון', en: 'Home page on a phone' },
        caption: { he: 'עמוד הבית בטלפון', en: 'Home page on a phone' },
      },
    ],
    links: {},
    audiences: {
      freelance: {
        tier: 'flagship',
        order: 3,
        pitch: {
          he: 'לסוכנויות ולאנשי IT שעדיין שולחים סיסמאות במייל. כולל הרשמה עם גוגל, מנויים בתשלום, מיילים אוטומטיים ונגישות לפי התקן.',
          en: 'For agencies and IT people who still send passwords by email. Includes Google sign-in, paid subscriptions, automatic emails and accessibility to standard.',
        },
      },
      employers: {
        tier: 'featured',
        order: 4,
        pitch: {
          he: 'Next.js 16 + Supabase + Lemon Squeezy Webhooks + React-PDF, עם 92 קומיטים ב-Git-Flow ו-31 קובצי בדיקות.',
          en: 'Next.js 16 + Supabase + Lemon Squeezy webhooks + React-PDF, delivered via 92 Git-Flow commits and 31 test files.',
        },
      },
    },
  },
  {
    slug: 'factory-incident-tracking',
    name: 'Factory Incident Tracking',
    visibility: 'private',
    status: {
      he: 'מערכת מלאה בעברית',
      en: 'Complete system, Hebrew-first',
    },
    category: {
      he: 'מערכת ניהול למפעל',
      en: 'Factory management system',
    },
    tagline: {
      he: 'עובדי הרצפה מדווחים על תקלה מהטלפון, והמנהל רואה מי מטפל בה ומה חוזר על עצמו.',
      en: 'Floor workers report a fault from their phone; managers see who is handling it and what keeps breaking.',
    },
    summary: {
      he: 'מערכת ווב עסקית בעברית (עם תשתית i18n להרחבה לשפות נוספות) לעובדי רצפת ייצור ומנהלים: דיווח תקלה מהיר מאייפון/אנדרואיד, הפרדת ארגונים, אימות מבוסס Allowlist, התראות מייל, ייצוא אקסל וממשק Industrial Sleek.',
      en: 'Hebrew/RTL-first (extensible next-intl) manufacturing fault-tracking platform supporting floor workers and managers on iPhone and Android, with multi-tenant organization isolation, allowlist OAuth/OTP auth, email notifications, Excel export, and an Industrial Sleek UI.',
    },
    problem: {
      he: 'במפעלי ייצור תקלות מכונה מדווחות בעל-פה או בקבוצות וואטסאפ ונעלמות בלי היסטוריה, בלי אחריות ברורה ובלי יכולת לזהות תקלות חוזרות.',
      en: 'Manufacturing plants often log machine faults verbally or in chat groups, losing resolution history, ownership tracking, and visibility into recurring failures.',
    },
    architecture: {
      he: 'Next.js 16 + React 19 + next-intl עם שכבת גישה לנתונים מופרדת מעל PostgreSQL/Supabase (הפרדת org_id קשיחה), אימות סגור (Allowlist) דרך Google OAuth / OTP ללא הרשמה חופשית, Resend להתראות, ייצוא xlsx, וביקורות QA + Clean Code עם Jest ו-Playwright.',
      en: 'Next.js 16 + React 19 + next-intl over a refactored data-access layer backed by PostgreSQL/Supabase with strict org_id tenant boundaries, closed allowlist auth (Google OAuth / OTP), Resend notifications, xlsx reporting, and Jest + Playwright test suites.',
    },
    decisions: {
      he: [
        'הפרדת שכבת ה-Data Access מהתשתית (Supabase) כדי לאפשר מעבר חלק ל-PostgreSQL עצמאי ללא נעילת ספק ולמנוע דליפת נתונים בין ארגונים.',
        'אימות מבוסס Allowlist (ללא Self-Signup) והפרדת הרשאות קשיחה בין עובד רצפת ייצור (דיווח בלבד) למנהל (ניהול, פעולות פתרון וסגירה).',
        'תכנון Mobile-First נקי לתמיכה חלקה באייפון ובאנדרואיד בסביבת מפעל, יחד עם מנוע תרגומים (next-intl) מוכן להרחבה.',
        'שילוב שער איכות ב-Build (npm run test:all && next build) כך שגרסה לא נבנית עם בדיקות נכשלות.',
      ],
      en: [
        'Refactored data access behind clean repository boundaries to decouple from Supabase and enforce strict server-side org_id tenant isolation.',
        'Enforced closed allowlist authentication (zero self-signup) with clear RBAC separation between floor Workers and Managers.',
        'Engineered mobile-first Industrial Sleek UX for both iOS and Android alongside extensible next-intl localization.',
        'Gated production builds on passing automated tests (npm run test:all && next build).',
      ],
    },
    outcomes: {
      he: [
        '81 קומיטים, 92 קובצי קוד ו-23 קובצי בדיקות אוטומטיות (Jest + Playwright).',
        'זרימת עבודה מלאה בעברית מרצפת הייצור ועד דשבורד מנהלים, היסטוריית פעולות וייצוא לאקסל.',
      ],
      en: [
        '81 commits, 92 code files, and 23 automated test files (Jest + Playwright).',
        'Complete Hebrew/RTL operational workflow from floor-level incident capture to manager dashboards, action timelines, and Excel export.',
      ],
    },
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'next-intl (RTL)', 'Supabase', 'PostgreSQL', 'Resend', 'Zod', 'XLSX', 'Jest', 'Playwright'],
    filterTags: ['TypeScript & Web', 'Backend & SaaS'],
    metrics: [
      { value: '81', label: { he: 'קומיטים', en: 'Commits' } },
      { value: '23', label: { he: 'קובצי טסט', en: 'Test Files' } },
      { value: 'Multi-Tenant', label: { he: 'הפרדת ארגונים', en: 'Org Isolation' } },
      { value: 'RTL + Mobile', label: { he: 'עברית ומובייל', en: 'Hebrew & Mobile' } },
    ],
    diagramSrc: '/images/diagrams/factory-incident-tracking-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של Factory Incident Tracking: עובד מפעל ומנהל במובייל, Next.js RTL, אימות Allowlist, הפרדת ארגונים, התראות מייל וייצוא אקסל',
      en: 'Factory Incident Tracking architecture diagram: mobile worker/manager, Next.js RTL, allowlist auth, multi-tenant isolation, email alerts, and Excel export',
    },
    media: [
      {
        src: '/images/projects/factory-incident-tracking/dashboard-desktop.webp',
        alt: { he: 'לוח הבקרה של המנהל: כל התקלות הפתוחות, לפי מכונה, סוג ודחיפות', en: 'Manager dashboard: every open fault by machine, type and urgency' },
        caption: { he: 'לוח הבקרה של המנהל: כל התקלות הפתוחות, לפי מכונה, סוג ודחיפות', en: 'Manager dashboard: every open fault by machine, type and urgency' },
      },
      {
        src: '/images/projects/factory-incident-tracking/issue-detail-desktop.webp',
        alt: { he: 'דף תקלה: מי מטפל, מה נעשה ומה הסטטוס', en: 'Fault page: who is handling it, what was done, current status' },
        caption: { he: 'דף תקלה: מי מטפל, מה נעשה ומה הסטטוס', en: 'Fault page: who is handling it, what was done, current status' },
      },
      {
        src: '/images/projects/factory-incident-tracking/report-form-mobile.webp',
        alt: { he: 'דיווח תקלה מהטלפון, ישר מרצפת הייצור', en: 'Reporting a fault from a phone, right on the factory floor' },
        caption: { he: 'דיווח תקלה מהטלפון, ישר מרצפת הייצור', en: 'Reporting a fault from a phone, right on the factory floor' },
      },
    ],
    links: {},
    audiences: {
      freelance: {
        tier: 'flagship',
        order: 2,
        pitch: {
          he: 'במקום תקלות שנבלעות בקבוצת וואטסאפ: דיווח מהטלפון בכמה שניות, היסטוריה לכל מכונה, התראות במייל וייצוא לאקסל. כל מפעל רואה רק את הנתונים שלו.',
          en: 'Instead of faults lost in a group chat: report from a phone in seconds, history for every machine, email alerts and Excel export. Each plant sees only its own data.',
        },
      },
      employers: {
        tier: 'featured',
        order: 5,
        pitch: {
          he: 'מערכת Multi-Tenant ב-Next.js 16 + next-intl עם Allowlist Auth, בידוד שכבת נתונים ובדיקות Jest + Playwright.',
          en: 'Multi-tenant Next.js 16 + next-intl application with allowlist auth, decoupled data access, and Jest + Playwright suites.',
        },
      },
    },
  },
  {
    slug: 'stackscore-lab',
    name: 'StackScore Lab',
    visibility: 'private',
    status: {
      he: 'באוויר',
      en: 'Live',
    },
    category: {
      he: 'אתר תוכן ולידים',
      en: 'Content and lead-generation site',
    },
    tagline: {
      he: 'אתר השוואות עם שאלון התאמה קצר שאוסף לידים, ונטען מהר במיוחד.',
      en: 'A comparison site with a short matching quiz that collects leads, built to load fast.',
    },
    summary: {
      he: 'פלטפורמת צמיחה מהירה על Edge הכוללת שאלון התאמה של 30 שניות (AI Stack Finder Quiz), מטריצות השוואה, לכידת לידים ב-Cloudflare D1, הפרדת ציות קשיחה בקוד בין קמפיינים ממומנים לאורגני ו-30 בדיקות Playwright E2E.',
      en: 'High-speed edge web platform featuring an interactive 30-second AI Stack Finder Quiz, structured comparison matrices, Cloudflare D1 lead capture, code-enforced paid vs. organic compliance routing, and a 30-spec Playwright E2E test suite.',
    },
    problem: {
      he: 'אתרי השוואות ו-Affiliate נוטים להיות איטיים, עמוסי סקריפטים וחשופים להפרות ציות של רשתות פרסום ו-FTC. נדרשה פלטפורמה אולטרה-מהירה שאוכפת רגולציה וציות ברמת הקוד עצמו.',
      en: 'Comparison and affiliate sites are often slow, bloated, and prone to ad-network or FTC compliance violations. The goal was an ultra-fast edge platform enforcing compliance rules directly in code.',
    },
    architecture: {
      he: 'Astro SSR רץ על Cloudflare Workers עם מסד נתונים Cloudflare D1 (מיגרציות SQL), ולידציית Zod 4, נתב ציות קשיח המפריד בין Bucket 1 (מאושר ממומן) ל-Bucket 2 (אורגני וניוזלטר בלבד), נכסי SVG קלי משקל ומערך בדיקות Vitest + 30 מפרטי Playwright E2E.',
      en: 'Astro SSR deployed on Cloudflare Workers backed by Cloudflare D1 SQL migrations, Zod 4 validation, a deterministic compliance router separating Bucket 1 (Paid-Approved) from Bucket 2 (Organic/Newsletter), lightweight SVG lab visuals, and Vitest + 30 Playwright E2E specs.',
    },
    decisions: {
      he: [
        'אכיפת כללי ציות וגילוי נאות (FTC / מדיניות סוחרים) בקוד ובבדיקות אוטומטיות — ולא כהנחיות ידניות שנשכחות.',
        'בחירה ב-Astro על Cloudflare Workers/D1 להשגת זמני טעינה מידיים ועלות תשתית מינימלית.',
        'בניית חבילת 30 בדיקות Playwright E2E לאימות זרימת ה-Quiz, טבלאות ההשוואה והמובייל לפני כל שינוי.',
      ],
      en: [
        'Enforced FTC endorsement disclosures and merchant paid-traffic rules programmatically in routing code and automated assertions.',
        'Selected Astro on Cloudflare Workers + D1 for sub-second global performance and near-zero infrastructure overhead.',
        'Built a 30-spec Playwright E2E suite verifying quiz funnels, compliance gates, and responsive layouts end-to-end.',
      ],
    },
    outcomes: {
      he: [
        '51 קובצי קוד, 13 קובצי בדיקות כולל 30 מפרטי Playwright E2E ובדיקות כיסוי ב-Vitest.',
        'הפרדת ציות מוכחת בקוד, נכסי הוכחה ויזואלית ב-SVG ותשתית Cloudflare D1 מוכנה להרחבה.',
      ],
      en: [
        '51 code files, 13 test files including a 30-spec Playwright E2E suite and Vitest coverage.',
        'Code-enforced compliance separation, lightweight SVG visual proofs, and Cloudflare D1 persistence ready to scale.',
      ],
    },
    stack: ['Astro SSR', 'TypeScript', 'Cloudflare Workers', 'Cloudflare D1', 'Zod 4', 'Playwright (30 specs)', 'Vitest', 'SVG Visuals'],
    filterTags: ['TypeScript & Web', 'Backend & SaaS'],
    metrics: [
      { value: '30 Specs', label: { he: 'בדיקות Playwright E2E', en: 'Playwright E2E Specs' } },
      { value: 'Edge SSR', label: { he: 'Cloudflare Workers + D1', en: 'Cloudflare Workers + D1' } },
      { value: '51', label: { he: 'קובצי קוד', en: 'Code Files' } },
      { value: 'Compliance', label: { he: 'אכיפה בקוד', en: 'Code-Enforced' } },
    ],
    diagramSrc: '/images/diagrams/stackscore-lab-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של StackScore Lab: Astro SSR על Cloudflare Workers, Quiz אינטראקטיבי, נתב ציות Bucket 1/2, D1 ובדיקות Playwright',
      en: 'StackScore Lab architecture diagram: Astro SSR on Cloudflare Workers, interactive quiz, Bucket 1/2 compliance router, D1 database, and Playwright E2E',
    },
    media: [
      {
        src: '/images/projects/stackscore-lab/home-desktop.webp',
        alt: { he: 'עמוד הבית', en: 'Home page' },
        caption: { he: 'עמוד הבית', en: 'Home page' },
      },
      {
        src: '/images/projects/stackscore-lab/quiz-result-desktop.webp',
        alt: { he: 'תוצאת השאלון: המלצה מותאמת לגולש', en: 'Quiz result: a recommendation tailored to the visitor' },
        caption: { he: 'תוצאת השאלון: המלצה מותאמת לגולש', en: 'Quiz result: a recommendation tailored to the visitor' },
      },
      {
        src: '/images/projects/stackscore-lab/compare-matrix-desktop.webp',
        alt: { he: 'טבלת השוואה עם סינון לפי צורך', en: 'Comparison table with filters by need' },
        caption: { he: 'טבלת השוואה עם סינון לפי צורך', en: 'Comparison table with filters by need' },
      },
      {
        src: '/images/projects/stackscore-lab/home-mobile.webp',
        alt: { he: 'האתר בטלפון', en: 'The site on a phone' },
        caption: { he: 'האתר בטלפון', en: 'The site on a phone' },
      },
    ],
    links: {},
    audiences: {
      freelance: {
        tier: 'featured',
        order: 4,
        pitch: {
          he: 'הגולש עונה על כמה שאלות ומקבל המלצה, והפרטים שלו נשמרים כליד. האתר רץ על שרתים קרובים לגולש, ולכן נטען מהר מכל מקום.',
          en: 'Visitors answer a few questions and get a recommendation, and their details are saved as a lead. The site runs on servers close to each visitor, so it loads fast anywhere.',
        },
      },
      employers: {
        tier: 'featured',
        order: 6,
        pitch: {
          he: 'Astro SSR + Cloudflare Workers/D1 + Zod 4 עם אכיפת ציות דטרמיניסטית בקוד ו-30 מפרטי Playwright E2E.',
          en: 'Astro SSR + Cloudflare Workers/D1 + Zod 4 featuring deterministic compliance-in-code and a 30-spec Playwright E2E suite.',
        },
      },
    },
  },
  {
    slug: 'musicxml-instruments',
    name: 'musicxml-instruments',
    visibility: 'public',
    status: {
      he: 'קוד פתוח (MIT)',
      en: 'Open source (MIT)',
    },
    category: {
      he: 'ספריית קוד פתוח',
      en: 'Open-source library',
    },
    tagline: {
      he: 'ספריית Python שמזהה כלי נגינה בתווים. PDF2MuseScore משתמש בה.',
      en: 'A Python library that identifies instruments in sheet music. PDF2MuseScore runs on it.',
    },
    summary: {
      he: 'חבילת Python 3.11+ מודולרית (PEP 561 py.typed) המספקת קטלוג דקלרטיבי אחיד של 99 כלי נגינה ב-8 משפחות, פענוח סמנטי רב-לשוני כולל צורות רבים וסקציות, מאומתת מול MuseScore4.exe עם ~98% כיסוי בדיקות.',
      en: 'Modular, strictly typed (PEP 561 py.typed) Python 3.11+ package providing a single-source-of-truth catalog of 99 instruments across 8 families, multilingual & plural semantic parsing, and ~98% test coverage verified against MuseScore4.exe.',
    },
    problem: {
      he: 'כלי עיבוד תווים ו-OMR מתקשים למפות תוויות חופשיות מהפרטיטורה (כמו "Horns in F 1 & 2" או "Violins I") למזהי W3C MusicXML 4.0, טרנספוזיציות ותוכניות MIDI בצורה דטרמיניסטית בלי תלויות כבדות.',
      en: 'OMR and score-processing pipelines struggle to deterministically map free-form score labels (e.g., "Horns in F 1 & 2", "Violins I") into W3C MusicXML 4.0 sound IDs, transpositions, and GM1 MIDI metadata without heavyweight dependencies.',
    },
    architecture: {
      he: 'קטלוג דקלרטיבי אחיד (Single Source of Truth) מבוסס ספרייה סטנדרטית של Python בלבד (dataclasses, xml.etree.ElementTree, re, logging), מפענח סמנטי דטרמיניסטי ללא יוריסטיקות שבירות, וצינור CI/CD עם בניית Wheel/SDist ואימות מול MuseScore 4.',
      en: 'Pure Python standard-library declarative catalog (dataclasses, xml.etree.ElementTree, re, logging), deterministic semantic parser with zero fragile heuristics, and GitHub Actions CI/CD building wheels/sdists validated against MuseScore 4.',
    },
    decisions: {
      he: [
        'אפס תלויות ריצה (Zero Runtime Dependencies) ורישיון MIT נקי (Clean-Room) המבוסס אך ורק על תקן W3C MusicXML 4.0 ו-General MIDI 1.',
        'תמיכה מובנית בכלים ללא סימני היתק (keyless_notation=True ל-Timpani) ובכלי סקציה ורבים.',
        'אימות פלט ה-MusicXML בפועל מול MuseScore4.exe כחלק מסוויטת הבדיקות (134+ בדיקות, ~98% כיסוי).',
      ],
      en: [
        'Zero runtime dependencies and clean-room MIT licensing derived strictly from W3C MusicXML 4.0 (sounds.xml) and General MIDI Level 1.',
        'First-class modeling of plural/section instruments and keyless_notation=True for Timpani.',
        'Validated emitted MusicXML directly against MuseScore4.exe alongside 134+ automated tests at ~98% coverage.',
      ],
    },
    outcomes: {
      he: [
        'קטלוג של 99 כלי נגינה על פני 8 משפחות עם ~98% כיסוי בדיקות ו-PEP 561 type safety.',
        'משולב בייצור בתוך PDF2MuseScore וזמין בקוד פתוח ב-GitHub עם תהליך CI ופרסום חבילה.',
      ],
      en: [
        '99-instrument catalog across 8 families with ~98% test coverage and full PEP 561 typing.',
        'Powers PDF2MuseScore in production and ships as an open-source GitHub repository with CI and wheel/sdist packaging.',
      ],
    },
    stack: ['Python 3.11+', 'W3C MusicXML 4.0', 'PEP 561 Typing', 'Pytest (~98%)', 'MuseScore 4 Verification', 'GitHub Actions'],
    filterTags: ['Python', 'Open Source'],
    metrics: [
      { value: '99', label: { he: 'כלי נגינה בקטלוג', en: 'Catalog Instruments' } },
      { value: '~98%', label: { he: 'כיסוי בדיקות', en: 'Test Coverage' } },
      { value: '0', label: { he: 'תלויות ריצה', en: 'Runtime Deps' } },
      { value: 'MIT', label: { he: 'קוד פתוח נקי', en: 'Clean-Room MIT' } },
    ],
    diagramSrc: '/images/diagrams/musicxml-instruments-arch.svg',
    diagramAlt: {
      he: 'דיאגרמת ארכיטקטורה של musicxml-instruments: תווית כלי נגינה, מפענח סמנטי, קטלוג 99 כלים, פלט MusicXML 4.0 ואימות MuseScore 4',
      en: 'musicxml-instruments architecture diagram: score label input, semantic parser, 99-instrument catalog, MusicXML 4.0 output, and MuseScore 4 verification',
    },
    media: [],
    links: {
      repoUrl: 'https://github.com/tomermayost/musicxml-instruments',
    },
    audiences: {
      freelance: {
        tier: 'secondary',
        order: 7,
        pitch: {
          he: 'חלק מ־PDF2MuseScore שהוצאתי כקוד פתוח כדי שגם אחרים יוכלו להשתמש בו. מזהה 99 כלי נגינה, גם כשהשם כתוב בצורות שונות.',
          en: 'A part of PDF2MuseScore I released as open source so others can use it too. Recognises 99 instruments, even when names are written in different ways.',
        },
      },
      employers: {
        tier: 'featured',
        order: 7,
        pitch: {
          he: 'תכנון ספריית Python נקייה (MIT, אפס תלויות, ~98% כיסוי, PEP 561) המדגימה מידול דומיין מדויק ואריזת קוד פתוח.',
          en: 'Clean-room MIT Python package (zero deps, ~98% coverage, PEP 561) showcasing domain modeling and open-source packaging.',
        },
      },
    },
  },
];

export const projects: Project[] = ProjectSchema.array().parse(rawProjects);
