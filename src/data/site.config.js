/**
 * ============================================================================
 *  THE ONLY FILE YOU NEED TO EDIT
 * ============================================================================
 *  Everything on the site — text, links, projects, prices — lives here.
 *  Anything marked // TODO is a placeholder you must replace before launch.
 *  Search this file for "TODO" to find them all.
 * ============================================================================
 */

export const site = {
  // --- Identity -------------------------------------------------------------
  name: 'Hashir Rajeef',
  role: 'Freelance Web Developer',
  location: 'Kerala, India',
  availability: 'Available for new projects',

  // Used for canonical URLs, sitemap and schema. TODO: your real domain.
  url: 'https://hashirrajeef.com',

  positioning:
    'I build custom websites and online stores for small businesses, with SEO and performance built in.',

  intro:
    'I’m a full-stack developer with a B.Tech in Computer Science (AI). You work directly with me from design through launch.',

  // --- Contact --------------------------------------------------------------
  contact: {
    email: 'hashirrajeef@gmail.com',
    // International format, digits only — used to build the wa.me link.
    whatsapp: '917025502203',
    whatsappMessage:
      'Hi Hashir, I found your portfolio and I would like to talk about a project.',
    github: 'https://github.com/hashirR786',
    linkedin: 'https://www.linkedin.com/in/hashir786',
  },

  /**
   * Contact form endpoint.
   * Formspree: create a form at https://formspree.io, paste the ID below.
   * EmailJS:   set provider to 'emailjs' and fill the three EmailJS fields.
   */
  form: {
    provider: 'formspree', // 'formspree' | 'emailjs'
    formspreeId: 'YOUR_FORM_ID', // TODO: e.g. 'xzbqwerty'
    emailjs: {
      serviceId: 'YOUR_SERVICE_ID', // TODO
      templateId: 'YOUR_TEMPLATE_ID', // TODO
      publicKey: 'YOUR_PUBLIC_KEY', // TODO
    },
  },

  // --- Navigation (drives both the desktop nav and the mobile menu) ---------
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Work', href: '#work' },
    { label: 'Process', href: '#process' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Contact', href: '#contact' },
  ],

  // --- Quick trust strip under the hero ------------------------------------
  stats: [
    { value: '8+', label: 'Projects shipped' },
    { value: '90+', label: 'Lighthouse scores' },
    { value: '1–3 wk', label: 'Typical delivery' },
    { value: '100%', label: 'Direct communication' },
  ],
};

// --- Services ---------------------------------------------------------------
export const services = [
  {
    icon: 'globe',
    title: 'Custom business websites',
    lines: [
      'A site built for your business, not pulled off a template shelf.',
      'Fast, mobile-first and easy for you to update.',
    ],
    includes: [
      'Up to 6 custom-designed pages',
      'Mobile-first responsive build',
      'Contact forms and Google Maps',
      'Analytics and Search Console setup',
    ],
  },
  {
    icon: 'cart',
    title: 'E-commerce stores',
    lines: [
      'Sell online with a store you actually own and control.',
      'Product catalog, cart, payments and an admin panel.',
    ],
    includes: [
      'Product catalog with variants and search',
      'Cart, checkout and order emails',
      'Razorpay / Stripe payment integration',
      'Admin dashboard for products and orders',
    ],
  },
  {
    icon: 'search',
    title: 'SEO optimization',
    lines: [
      'Get found by the people already searching for you.',
      'Technical SEO done properly, not guessed at.',
    ],
    includes: [
      'Technical SEO audit and fixes',
      'Meta tags, Open Graph and JSON-LD schema',
      'Core Web Vitals and speed tuning',
      'Sitemap, robots.txt and indexing checks',
    ],
  },
  {
    icon: 'sparkle',
    title: 'Landing pages & redesigns',
    lines: [
      'One page with one job: turning visitors into enquiries.',
      'Modern animation that guides attention, never distracts.',
    ],
    includes: [
      'Conversion-focused single-page build',
      'Scroll and micro-interaction animation',
      'Copy structure and CTA placement',
      'A/B-ready sections and event tracking',
    ],
  },
];

// --- Featured work (three large case-study cards) ---------------------------
export const featuredProjects = [
  {
    name: 'Doc-Clearance',
    tagline: 'A service and enquiry website for Gulf Nejoom’s document clearance business in the UAE.',
    image: 'images/doc-clearence.webp',
    imageWidth: 1912,
    imageHeight: 977,
    imageAlt: 'Gulf Nejoom document clearance landing page with a city skyline',
    problem:
      'Gulf Nejoom needed a place to explain its services and help prospective clients get in touch.',
    solution:
      'I built a site that explains its document clearance, PRO, and typing services, with direct contact by phone or WhatsApp.',
    result:
      'Visitors can identify the service they need and contact Gulf Nejoom directly to discuss their paperwork.',
    live: 'https://gulfnejoom.com/',
  },
  {
    name: 'Wellspace',
    tagline: 'A multi-page business website on a custom domain.',
    image: 'images/wellspace.webp',
    imageWidth: 1918,
    imageHeight: 992,
    imageAlt: 'Wellspace Cleaning website with the heading “Precision in every clean”',
    problem:
      'The business had no web presence — enquiries came only through word of mouth, and there was nowhere to send a prospective customer.',
    solution:
      'A multi-page website with dedicated services, pricing and contact pages, built mobile-first and deployed on a custom domain with SEO in place from day one.',
    result:
      'A credible home on the web that answers the common questions before a customer ever calls, and a contact route that lands straight in the inbox.',
    live: 'https://wellspacecleaning.ca/',
  },
  {
    name: 'United Stories by Arun',
    tagline: 'A photography portfolio with client enquiries for weddings, couples, graduations, and maternity shoots.',
    image: 'images/wedding-planner.webp',
    imageWidth: 1918,
    imageHeight: 923,
    imageAlt: 'United Stories by Arun gallery with London city and couple portraits',
    problem:
      'Prospective clients needed a place to see Arun’s photography style and ask about a shoot.',
    solution:
      'I built a gallery-led website with work organised by shoot type and a clear enquiry route.',
    result:
      'Visitors can browse past shoots for inspiration and contact Arun directly about the session they have in mind.',
    live: 'https://unitedstoriesbyarun.co.uk/',
  },
];

// --- Walrus -----------------------------------------------------------------
export const walrus = {
  name: 'Walrus',
  summary: 'A study hub for CBSE Classes 11–12.',
  description:
    'I built Walrus to help students prepare for entrance exams, keep track of applications, and decide what to study next.',
  caseStudyPath: 'work/walrus/',
  url: 'https://walrus-frontend-gr50.onrender.com/',
  homeImage: {
    src: 'images/walrus-homepage.webp',
    width: 1918,
    height: 1047,
    cropRight: 17,
    alt: 'Walrus dashboard showing a focus chapter, daily quiz, revision queue, flashcards, and a mistake notebook',
  },
  levels: [
    {
      id: 'learn',
      label: 'Learn',
      title: 'Revise a chapter and clear up doubts',
      features: [
        { title: 'NCERT and CBSE resources', description: 'Find official textbooks, previous-year papers, and sample papers by subject and class.' },
        { title: 'Notes and flashcards', description: 'Review the key ideas in a chapter before a test.' },
        { title: 'AI Doubt Solver', description: 'Type a question, use the microphone, or upload a photo of your notes, handwriting, or a diagram.' },
      ],
      screenshots: [
        {
          label: 'NCERT resources',
          src: 'images/walrus-resources.webp',
          width: 1590,
          height: 1070,
          cropTop: 30,
          cropRight: 18,
          alt: 'Resources page with Class 11 and 12 filters, NCERT chapter PDFs, and tabs for previous-year and sample papers',
        },
        {
          label: 'Doubt solver',
          src: 'images/walrus-doubt-solver.webp',
          width: 1598,
          height: 1051,
          alt: 'AI Doubt Solver with subject and chapter filters, step-by-step mode, and options to type, speak, or attach a photo',
        },
      ],
    },
    {
      id: 'practise',
      label: 'Practise',
      title: 'Make entrance preparation a daily habit',
      features: [
        { title: 'Daily JEE or NEET quiz', description: 'Take a timed multiple-choice quiz and use the subject breakdown to review where you lost marks.' },
        { title: 'Mistake Notebook', description: 'Retry questions saved from practice sessions and mock tests.' },
      ],
      screenshots: [
        {
          label: 'Daily entrance quiz',
          src: 'images/walrus-daily-quiz.webp',
          width: 1918,
          height: 1035,
          cropRight: 17,
          alt: 'Daily JEE quiz showing the time limit, strict exam mode, leaderboard, and results broken down by subject',
        },
      ],
    },
    {
      id: 'test',
      label: 'Test',
      title: 'Rehearse under exam conditions',
      features: [
        { title: 'CBSE mock papers', description: 'Generate a board-style paper by subject, chapter scope, duration, and marks.' },
        { title: 'Strict Exam Mode', description: 'Sit a mock exam in fullscreen on desktop, with warnings when you leave fullscreen or switch tabs.' },
        { title: 'Student and teacher workflows', description: 'Use Walrus for independent study or teacher-led practice and assessment.' },
      ],
      screenshots: [
        {
          label: 'Practice Engine',
          src: 'images/walrus-practice-engine.webp',
          width: 1918,
          height: 1046,
          cropRight: 17,
          alt: 'Practice Engine with a CBSE mock paper builder, chapter scope, duration and marks, and the Strict Exam Mode option',
        },
      ],
    },
    {
      id: 'track',
      label: 'Track',
      title: 'Know when to apply and what to study next',
      features: [
        { title: 'Entrance exam updates', description: 'Search the exam directory, check registration and exam dates, follow exams for alerts, and find application guidance and official notices.' },
        { title: 'Study planner', description: 'Plan short study blocks around your exam date and chapter progress.' },
        { title: 'Syllabus Tracker', description: 'Mark chapters as in progress or complete and see what is still left by subject.' },
        { title: 'Weekly reports and analytics', description: 'Review your progress each week and see which topics need attention.' },
      ],
      screenshots: [
        {
          label: 'Entrance exams',
          src: 'images/walrus-entrance.webp',
          width: 1601,
          height: 1078,
          cropTop: 39,
          cropRight: 18,
          alt: 'Entrance exam directory with NEET UG, JEE Main, KEAM, and CUSAT CAT, including registration information and official links',
        },
        {
          label: 'Study planner',
          src: 'images/walrus-planner.webp',
          width: 1917,
          height: 1021,
          cropRight: 17,
          alt: 'Weekly Study Plan showing an exam goal, a week of scheduled study, and daily tasks with a focus timer',
        },
        {
          label: 'Syllabus tracker',
          src: 'images/walrus-syllabus.webp',
          width: 1917,
          height: 1045,
          cropRight: 16,
          alt: 'CBSE Classes 11 and 12 Syllabus Tracker showing overall completion and chapter progress by subject',
        },
      ],
    },
    {
      id: 'community',
      label: 'Community',
      title: 'Study alongside classmates',
      features: [
        { title: 'Doubt Forum', description: 'Post a question by subject so classmates and the AI tutor can respond.' },
        { title: 'Share Notes', description: 'Share notes with a link or attach an image or diagram.' },
        { title: 'Study Room', description: 'Chat with classmates and use the built-in focus timer.' },
      ],
      screenshots: [
        {
          label: 'Doubt Forum',
          src: 'images/walrus-community-forum.webp',
          width: 1918,
          height: 1043,
          cropRight: 17,
          alt: 'Community Hub Doubt Forum with a form to post a question and select a subject',
        },
        {
          label: 'Share Notes',
          src: 'images/walrus-community-notes.webp',
          width: 1607,
          height: 1076,
          cropTop: 38,
          cropRight: 18,
          alt: 'Community Hub note-sharing form with fields for title, subject, description, link, and an image or diagram',
        },
        {
          label: 'Study Room',
          src: 'images/walrus-community-study-room.webp',
          width: 1917,
          height: 1025,
          alt: 'Community Hub Study Room with chat, study status, and a 25-minute focus timer',
        },
      ],
    },
  ],
  example: {
    topic: 'Class 11 Physics · Motion in a straight line',
    question: 'A ball is thrown straight up. At its highest point, what are its velocity and acceleration?',
    answer:
      'Its velocity is momentarily zero as it changes direction. Gravity is still acting, so its acceleration is about 9.8 m/s² downward, even at that instant.',
  },
};

// --- More projects (compact grid showing range) -----------------------------
export const moreProjects = [
  {
    name: 'BlocX',
    blurb:
      'Decentralized social platform where posts live on IPFS and identity sits on-chain, with no central server to censor them.',
  },
  {
    name: 'RedVER',
    blurb:
      'Redis-compatible cache engine written from scratch in Python — RESP protocol, key expiry and persistence.',
  },
  {
    name: 'Neuro-Symbolic Narrative Engine',
    blurb:
      'Story generation that pairs an LLM with a knowledge graph, so plots stay internally consistent across chapters.',
  },
  {
    name: 'Gesture-Controlled Robotic Arm',
    blurb:
      'A robotic arm driven by hand gestures read from a camera feed, with motion planning handled in ROS2.',
  },
];

// --- Process ----------------------------------------------------------------
export const process = [
  {
    title: 'Discuss',
    body: 'A call or WhatsApp chat about your business, your customers and what the site has to achieve. You get a fixed quote and timeline before anything starts.',
  },
  {
    title: 'Design',
    body: 'I map the pages and show you the look and feel early. You give feedback on a design, not on a half-built site — changes are cheap at this stage.',
  },
  {
    title: 'Build',
    body: 'I build it mobile-first with SEO and speed baked in, and share a live preview link you can check on your own phone as it comes together.',
  },
  {
    title: 'Launch & support',
    body: 'Domain, hosting, analytics and Search Console set up for you. Then 30 days of free fixes and a walkthrough so you can update content yourself.',
  },
];

// --- Pricing ----------------------------------------------------------------
// TODO: set your real prices. These are placeholders in INR.
export const pricing = [
  {
    name: 'Starter',
    price: '₹8,999',
    best: 'Small business websites, portfolios and launch pages',
    features: [
      'Up to 5 custom-designed pages',
      'Mobile-first responsive build',
      'Contact form and WhatsApp button',
      'Basic on-page SEO',
      'Deployment on your domain',
      '15 days of post-launch fixes',
    ],
    cta: 'Start with Starter',
    highlighted: false,
  },
  {
    name: 'Business',
    best: 'Small businesses that need a full web presence',
    features: [
      'Up to 6 custom-designed pages',
      'Scroll animations and micro-interactions',
      'Full technical SEO and schema markup',
      'Google Analytics and Search Console',
      'Blog or gallery section',
      'Speed tuning for Core Web Vitals',
      '30 days of post-launch support',
    ],
    cta: 'Get a quote',
    highlighted: true,
  },
  {
    name: 'E-commerce',
    best: 'Shops and brands ready to sell online',
    features: [
      'Everything in Business',
      'Product catalog with variants and search',
      'Cart, checkout and order emails',
      'Razorpay or Stripe integration',
      'Admin dashboard for products and orders',
      'Inventory and order tracking',
      '60 days of post-launch support',
    ],
    cta: 'Get a quote',
    highlighted: false,
  },
];

export const pricingNote =
  'Every project is different. If none of these fit, tell me what you need and I will put together a custom quote — usually within a day.';

// --- Why work with me -------------------------------------------------------
export const whyMe = [
  {
    icon: 'bolt',
    title: 'Fast delivery',
    body: 'Most sites go live in one to three weeks, with a preview link from the first week so you are never waiting in the dark.',
  },
  {
    icon: 'phone',
    title: 'Mobile-first, always',
    body: 'Most of your customers arrive on a phone. I design for a 360px screen first, then scale up — not the other way around.',
  },
  {
    icon: 'search',
    title: 'SEO built in, not bolted on',
    body: 'Semantic markup, schema, fast loads and clean metadata from the first commit, so you are not paying someone to fix it later.',
  },
  {
    icon: 'chat',
    title: 'You talk to the developer',
    body: 'No account manager relaying messages. You message me on WhatsApp and the person who writes the code answers.',
  },
  {
    icon: 'shield',
    title: 'Post-launch support',
    body: 'Free fixes after launch, a handover walkthrough, and a maintenance option if you would rather I keep looking after it.',
  },
  {
    icon: 'rupee',
    title: 'Prices that make sense',
    body: 'Agency-quality work without agency overheads. You get a fixed quote up front — no hourly surprises at the end.',
  },
];

// --- Derived helpers (no need to edit) --------------------------------------
export const whatsappLink = `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(
  site.contact.whatsappMessage
)}`;

export const enquirySubject = 'Website project enquiry';
export const mailtoLink = `mailto:${site.contact.email}?subject=${encodeURIComponent(enquirySubject)}`;
