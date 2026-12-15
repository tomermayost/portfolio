// Draft copy for the single client-facing landing page.
// Final wording is written in step 2 from Tomer's own answers.
export const he = {
  meta: {
    siteTitle: 'תומר מיוסט (Tomer Mayost) | פיתוח תוכנה לעסקים',
    siteDescription:
      'תומר מיוסט (Tomer Mayost), מפתח תוכנה עצמאי. מערכות ניהול, אתרים עם משתמשים ותשלומים, אוטומציות וכלי AI לעסקים. פיתוח לפי הסטנדרטים של הייטק, ישירות מול המפתח.',
  },
  nav: {
    services: 'מה אני בונה',
    work: 'עבודות',
    engineering: 'מתחת למכסה',
    process: 'איך עובדים',
    about: 'עליי',
    contact: 'דברו איתי',
    switchLangLabel: 'English',
    switchLangAria: 'Switch language to English',
    skipToContent: 'דלג לתוכן הראשי',
    primaryAria: 'ניווט ראשי',
    footerAria: 'ניווט תחתון',
    menuOpen: 'פתח תפריט ניווט',
    menuClose: 'סגור תפריט ניווט',
  },
  landing: {
    hero: {
      headline: 'תוכנה לעסק שלך, בנויה לפי הסטנדרטים של הייטק.',
      headlineAccent: 'הסטנדרטים של הייטק.',
      subheadline:
        'עבדתי שנים כמפתח בחברות כמו JFrog ו־Waycare. היום אני בונה לעסקים מערכות ניהול, אתרים עם משתמשים ותשלומים, אוטומציות וכלי AI. אתם עובדים ישירות מולי, מהאפיון ועד שהמערכת באוויר.',
      primaryCta: 'לשיחה ראשונה',
      secondaryCta: 'לעבודות',
      terminal: {
        title: 'release / your-business-system',
        command: '$ deploy --env production',
        checks: ['בדיקות אוטומטיות עברו', 'בדיקת אבטחה', 'גיבויים מוגדרים', 'ניטור תקלות פעיל', 'קוד מסודר ומתועד'],
        live: 'המערכת באוויר',
      },
      system: { users: 'לקוחות', app: 'אפליקציה', data: 'נתונים', backup: 'גיבוי', monitoring: 'ניטור', ok: 'תקין' },
    },
    experience: {
      label: 'ניסיון בחברות הייטק',
      companies: ['JFrog', 'Waycare', 'Bond', 'Mellanox'],
    },
    sectionLabels: {
      services: 'שירותים',
      engineering: 'הנדסה',
      work: 'פרויקטים',
      testimonial: 'המלצה',
      process: 'תהליך',
      about: 'עליי',
      contact: 'יצירת קשר',
    },
    services: {
      heading: 'מה אני בונה',
      items: [
        {
          title: 'מערכות ניהול לעסק',
          description: 'במקום אקסלים וקבוצות וואטסאפ: מערכת אחת בעברית, מהמחשב ומהטלפון, שכל הצוות עובד בה.',
        },
        {
          title: 'אתרים ואפליקציות עם משתמשים ותשלומים',
          description: 'הרשמה, הרשאות, מנויים וסליקה, מוכנים ללקוחות אמיתיים.',
        },
        {
          title: 'חיבור בין מערכות ואוטומציות',
          description: 'המערכות שכבר יש לכם מדברות זו עם זו: המידע עובר לבד בין הכלים, ואף אחד לא מקליד אותו פעמיים.',
        },
        {
          title: 'העברת נתונים בין מערכות',
          description: 'מעבר ממערכת ישנה לחדשה, גם כשהנתונים מבולגנים: מיפוי, ניקוי ובדיקה שכל רשומה הגיעה למקום הנכון.',
        },
        {
          title: 'שדרוג ותיקון מערכות קיימות',
          description: 'מערכת שעובדת חלקית, איטית, או שאף אחד כבר לא מעז לגעת בה? אני נכנס לקוד, מתקן, משפר ומוסיף יכולות.',
        },
        {
          title: 'כלי AI',
          description: 'מודלי שפה במקום שבו הם באמת חוסכים זמן, בלי שהחשבון החודשי יברח.',
        },
      ],
    },
    engineering: {
      heading: 'מה שמתחת למכסה המנוע',
      paragraphs: [
        'כמעט כל מערכת נראית טוב בהדגמה. ההבדל מתגלה אחרי חצי שנה: כשמשהו נשבר בשישי בערב, כשצריך להוסיף פיצ׳ר, כשיש פי עשרה משתמשים.',
        'אני בונה את החלק שלא רואים באותה רמה שבניתי מערכות בחברות הייטק: בדיקות אוטומטיות, אבטחה, גיבויים, ניטור תקלות, וקוד מסודר ומתועד שקל לתחזק ולהרחיב.',
      ],
      xray: {
        layers: { interface: 'ממשק', logic: 'לוגיקה ובדיקת קלט', data: 'נתונים', services: 'שירותים', testing: 'בדיקות' },
        pause: 'עצור החלפה אוטומטית בין פרויקטים',
        play: 'המשך החלפה אוטומטית בין פרויקטים',
      },
      toolboxLabel: 'ארגז הכלים שלי',
      toolbox: [
        { group: 'Backend', items: ['Kotlin', 'Java', 'Python', 'Go', 'TypeScript'] },
        { group: 'Web', items: ['React', 'Next.js', 'Astro'] },
        { group: 'נתונים', items: ['PostgreSQL', 'MongoDB', 'Redis', 'MySQL'] },
        { group: 'ענן ותשתית', items: ['AWS', 'Docker', 'Kubernetes', 'Cloudflare', 'GitHub Actions'] },
        { group: 'AI', items: ['Claude', 'Gemini', 'OpenAI', 'Ollama', 'Antigravity'] },
      ],
    },
    work: {
      heading: 'עבודות',
      subheading: 'מוצרים ומערכות שבניתי. חלקם פרטיים, ועליהם אפשר לעבור יחד בשיחה.',
      filtersLabel: 'סינון עבודות',
      filters: {
        all: 'הכל',
        business: 'לעסקים',
        ai: 'AI',
        products: 'מוצרים שלי',
      },
      underTheHood: 'מתחת למכסה המנוע',
      filterCount: 'מוצגים {count} פרויקטים',
    },
    process: {
      heading: 'איך עובדים',
      stepLabel: 'שלב',
      steps: [
        {
          title: 'שיחה ראשונה',
          description: 'מספרים לי על העסק ועל מה שחסר. אני שואל הרבה שאלות.',
        },
        {
          title: 'אפיון',
          description:
            'מסמך שמפרט בדיוק מה נבנה, ולפיו נקבע המחיר. אם ממשיכים יחד, האפיון כלול. אם לא, משלמים רק עליו.',
        },
        {
          title: 'פיתוח בליווי צמוד',
          description: 'אני זמין לאורך כל הדרך, עונה בפירוט, ומתעד כל שלב כך שתמיד ברור איפה הפרויקט עומד.',
        },
        {
          title: 'עלייה לאוויר',
          description: 'המערכת עולה, הצוות מתחיל לעבוד איתה, ואני נשאר זמין לתיקונים ולשיפורים.',
        },
      ],
    },
    testimonial: {
      heading: 'מה אומרים עליי',
      quote:
        'Tomer is a highly skilled engineer who can spin up any startup in a very fast pace. I would suggest anyone who is building a company to hire him!',
      translation: 'תומר מהנדס מוכשר מאוד שיכול להרים כל סטארטאפ בקצב מהיר. הייתי ממליץ לכל מי שבונה חברה להעסיק אותו.',
      author: 'יוני דוידסון',
      context: 'עבד איתי באותו צוות · המלצה ב־LinkedIn',
    },
    about: {
      heading: 'קצת עליי',
      paragraphs: [
        'אני תומר מיוסט, בוגר מדעי המחשב במכללה האקדמית תל־חי בהצטיינות יתרה ומצטיין נשיא, והנדסאי אלקטרוניקה ממכללת בראודה, גם כן בהצטיינות יתרה. לפני שהפכתי לעצמאי עבדתי בחברות הייטק:',
        'עוד בזמן התואר פיתחתי כלי אוטומציה ב־Python במשרת סטודנט ב־Mellanox, והייתי מרצה לתורת החשמל ולאלקטרוניקה בלימודי ההנדסאים בתל־חי. משם הרגל שנשאר איתי: להסביר דברים מורכבים בגובה העיניים.',
        'היום אני עצמאי ובונה מערכות לעסקים. לצד זה אני מפתח את PDF2MuseScore, תוכנה חינמית למוזיקאים שזמינה בחנות של מיקרוסופט.',
      ],
      experience: [
        { company: 'Waycare', text: 'מהנדס Backend בכיר. בניתי מערכות מהתכנון ועד הייצור, הייתי אחראי על היציבות והניטור שלהן, וחנכתי מפתחים.' },
        { company: 'Bond', text: 'מהמפתחים הראשונים בסטארט־אפ. בניתי את תשתית השרת מאפס, כולל חיבורים לשירותים כמו Auth0 ו־Twilio.' },
        { company: 'JFrog', text: 'פיתוח במערכת בקנה מידה גדול שחברות רבות סומכות עליה, עם סטנדרטים גבוהים של אבטחה ואמינות.' },
      ],
      photoAlt: 'תומר מיוסט',
    },
    contact: {
      heading: 'יש לכם משהו שצריך לבנות?',
      description: 'כתבו לי כמה שורות על העסק ועל מה שחסר לכם, ונקבע שיחה.',
    },
  },
  project: {
    backHome: 'לכל העבודות',
    breadcrumbAria: 'ניווט פירורי לחם',
    projectNavAria: 'ניווט בין פרויקטים',
    summaryHeading: 'בקצרה',
    viewCaseStudy: 'איך זה בנוי',
    publicBadge: 'קוד פתוח',
    privateBadge: 'פרויקט פרטי',
    flagshipBadge: 'פרויקט דגל',
    githubCta: 'קוד ב־GitHub',
    storeCta: 'Microsoft Store',
    liveCta: 'אתר הפרויקט',
    problemHeading: 'הבעיה',
    architectureHeading: 'איך זה בנוי',
    diagramHeading: 'דיאגרמת ארכיטקטורה',
    decisionsHeading: 'החלטות שקיבלתי, ולמה',
    outcomesHeading: 'תוצאות',
    galleryHeading: 'צילומי מסך',
    demoData: 'נתוני דמו',
    stackHeading: 'טכנולוגיות',
    privateNote: 'הקוד של הפרויקט הזה פרטי. אפשר לעבור עליו יחד בשיחה.',
    prevProject: 'הפרויקט הקודם',
    nextProject: 'הפרויקט הבא',
    openDiagramFull: 'לפתוח בגודל מלא',
    zoomImageAria: 'הגדלת תמונה לתצוגה מפורטת',
    closeZoomAria: 'סגירת תצוגה מוגדלת',
    diagramScrollHint: 'אפשר לגלול הצידה',
    contactTitle: 'רוצים משהו דומה לעסק שלכם?',
    contactDescription: 'כתבו לי כמה שורות על מה שאתם צריכים, ונקבע שיחה.',
  },
  actions: {
    emailMe: 'שלחו לי מייל',
    copyEmail: 'העתק מייל',
    emailCopied: 'המייל הועתק',
    copyEmailAria: 'העתק כתובת מייל ללוח',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    stackoverflow: 'Stack Overflow',
  },
  footer: {
    rights: 'תומר מיוסט',
  },
} as const;

export type TranslationDictionary = typeof he;
