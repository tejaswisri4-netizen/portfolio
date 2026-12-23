/**
 * Centralized Portfolio Data for TEJAS.OS
 * ---------------------------------------------------------------------------
 * Single source of truth used across the Hero, Projects, Research, Academics,
 * Skills, Experience, About, Contact, Command Palette, and TEJAS.AI assistant.
 *
 * All optional / pending items are left as empty strings or null so the UI
 * gracefully hides unavailable actions instead of showing broken links.
 * Fill in your real links and file paths below before deploying.
 */

export type ProjectCategory =
  | 'All'
  | 'Artificial Intelligence'
  | 'Computer Vision'
  | 'Data Analytics'
  | 'Full-Stack Development'
  | 'Database Systems'

export interface ProjectCaseStudy {
  label: string
  content: string
  bullets?: string[]
}

export interface Project {
  id: string
  number: string
  title: string
  shortTitle: string
  category: string
  filterCategories: Exclude<ProjectCategory, 'All'>[]
  status: 'Completed' | 'In Progress'
  accent: string
  accentSoft: string
  description: string
  highlights: string[]
  techStack: string[]
  visualType: 'blinkit' | 'medicine' | 'yolo'
  layoutSpan: string
  architectureFlow?: string[]
  caseStudy: {
    overview: string
    sections: ProjectCaseStudy[]
  }
  /** Optional editable links — buttons appear only when non-empty */
  githubUrl: string
  liveDemoUrl: string
  /** Optional actual screenshots — gallery renders only when populated */
  screenshots: { src: string; alt: string; caption?: string }[]
  /** Optional verified results — renders only when supplied */
  verifiedResults: { label: string; value: string }[]
}

export interface ResearchItem {
  id: string
  number: string
  title: string
  status: 'Research in Progress'
  area: string
  accent: string
  description: string
  interests: string[]
  visualType: 'optimization' | 'nlp'
  pipeline?: string[]
  /** Optional editable document link — button renders only when non-empty */
  documentUrl: string
}

export interface SkillItem {
  name: string
  category: SkillCategory
  purpose: string
  relatedProjectIds: string[]
  accent: string
}

export type SkillCategory =
  | 'All'
  | 'Programming & Development'
  | 'AI & Machine Learning'
  | 'Data Science & Analytics'
  | 'Database & Cloud'
  | 'Web & Tools'

export interface SentimentExample {
  id: string
  text: string
  sentiment: 'Positive' | 'Negative' | 'Neutral'
  cues: { token: string; note: string; tone: 'pos' | 'neg' | 'neu' }[]
  explanation: string
}

export interface InternshipPrompt {
  id: string
  question: string
  answer: string
}

export const PORTFOLIO_DATA = {
  brand: {
    name: 'TEJAS.OS',
    theme: 'DIGITAL DREAMSCAPE',
    themeSubtitle: 'Where Technology Meets Art',
    tagline: 'Beyond the Ordinary.',
    secondaryTagline: 'Engineering intelligence. Exploring possibilities.',
    philosophy:
      'Curiosity drives discovery. Creativity shapes innovation. Technology brings ideas to life.',
    aboutPhilosophy: 'Learn continuously. Build purposefully. Innovate intelligently.',
    footerQuote: 'Designed with curiosity. Built with intelligence.',
    copyrightYear: 2026,
    /** Replace with your deployed site URL for SEO / sharing notes */
    siteUrl: '',
  },

  personal: {
    fullName: 'Tejaswisri Sabarigiri',
    firstName: 'Tejaswisri',
    institution: 'Amrita Vishwa Vidyapeetham',
    degree: 'Integrated MSc Data Science',
    cgpa: 8.25,
    cgpaScale: 10,
    academicProgress: 'Up to Semester 7',
    expectedGraduation: '2028',
    availability: 'Open to Work',
    availabilityBanner: 'AVAILABLE FOR WORK & RESEARCH COLLABORATIONS',
    email: 'tejaswisri4@gmail.com',
    /** Editable optional fields — leave blank until ready */
    phone: '',
    githubUrl: '',
    linkedinUrl: '',
    /** Optional path in /public (e.g. '/Tejaswisri_Sabarigiri_CV.pdf') */
    resumePath: '',
    /** Optional path in /public or imported asset (never fabricate a portrait) */
    portraitImage: '',
    portraitAlt: 'Portrait of Tejaswisri Sabarigiri',
    rotatingRoles: [
      'Data Science Student',
      'Agentic AI Developer',
      'NLP Researcher',
      'Machine Learning Enthusiast',
      'Computer Vision Explorer',
      'Data Analytics Developer',
    ],
    heroIntro:
      "I'm a Data Science student at Amrita Vishwa Vidyapeetham, passionate about building intelligent systems, discovering meaningful insights from data and exploring the possibilities of artificial intelligence. My work combines technical curiosity, creative thinking and research-driven problem solving.",
    aboutBio: [
      "I'm Tejaswisri Sabarigiri, an Integrated MSc Data Science student at Amrita Vishwa Vidyapeetham, driven by curiosity, creativity and a passion for intelligent technology.",
      'I enjoy exploring how artificial intelligence, mathematics and data can be combined to solve meaningful real-world problems.',
      'My journey includes developing AI-based applications, building database-driven systems, creating interactive business intelligence dashboards and exploring research in optimization and financial sentiment analysis.',
      'Through academic projects and industry experience in Agentic AI, I am continuously developing my technical skills and expanding my understanding of intelligent systems.',
      'I am currently open to professional opportunities, research collaborations and experiences that allow me to learn, contribute and innovate.',
    ],
    keywords: ['Curiosity', 'Creativity', 'Intelligence', 'Innovation'],
    professionalInterests: [
      'Data Science',
      'Artificial Intelligence',
      'Agentic AI',
      'Machine Learning',
      'Natural Language Processing',
      'Computer Vision',
      'Optimization',
      'Business Intelligence',
      'Research and Development',
    ],
    opportunityInterests: [
      'Data Science',
      'Artificial Intelligence',
      'Machine Learning',
      'Natural Language Processing',
      'Data Analytics',
      'Research Internships',
      'Software Development',
      'Agentic AI',
    ],
    academicInterests: [
      {
        title: 'Artificial Intelligence',
        note: 'Agentic workflows, reasoning systems, and applied intelligence.',
      },
      {
        title: 'Machine Learning',
        note: 'Predictive modeling, feature engineering, and generalization.',
      },
      {
        title: 'Natural Language Processing',
        note: 'Contextual semantics, linguistic cues, and financial text.',
      },
      {
        title: 'Computer Vision',
        note: 'Visual perception, preprocessing, and object detection.',
      },
      {
        title: 'Data Analytics',
        note: 'Exploratory analysis, KPI framing, and visual storytelling.',
      },
      {
        title: 'Database Management Systems',
        note: 'Relational schemas, normalization, SQL, and NoSQL models.',
      },
      {
        title: 'Optimization',
        note: 'Mathematical methods improving efficiency and performance.',
      },
      {
        title: 'Data Structures & Algorithms',
        note: 'Problem decomposition, efficiency, and algorithmic thinking.',
      },
      {
        title: 'Mathematical Foundations of Data Science',
        note: 'Linear algebra, probability, calculus, and statistical reasoning.',
      },
    ],
  },

  experience: {
    company: 'Pyoda',
    role: 'Agentic AI Intern',
    duration: 'Two months',
    durationNumeric: 2,
    period: 'April – May',
    /** Editable year — leave blank until confirmed */
    year: '',
    status: 'Completed' as const,
    /** Optional path in /public to internship certificate */
    certificateUrl: '',
    description:
      'Completed a two-month internship at Pyoda, where I developed an Agentic AI-based chatbot and gained hands-on experience in building conversational AI systems within an industry environment.',
    contributions: [
      'Developed an Agentic AI chatbot during the internship.',
      'Worked on conversational AI system development.',
      'Explored intelligent user interactions.',
      'Gained practical experience in AI-powered application development.',
      'Applied technical knowledge to an industry project.',
    ],
    architectureFlow: [
      'User Input',
      'Agentic AI System',
      'Response Generation',
      'User Interface',
    ],
    demoPrompts: [
      {
        id: 'role',
        question: 'What did you build at Pyoda?',
        answer:
          'During the two-month internship at Pyoda (April – May), Tejaswisri developed an Agentic AI-based chatbot, focusing on conversational AI workflows and intelligent user interactions.',
      },
      {
        id: 'focus',
        question: 'How does an Agentic AI chatbot flow work?',
        answer:
          'At a conceptual level, a user message enters the system, the Agentic AI layer interprets intent and plans the response flow, structured output is generated, and the interface presents the reply clearly.',
      },
      {
        id: 'learnings',
        question: 'What industry skills were gained?',
        answer:
          'Hands-on exposure to conversational AI system development, interactive AI application design, translating academic foundations into practical workflows, and collaborating in an industry setting.',
      },
      {
        id: 'note',
        question: 'Is this the original Pyoda chatbot?',
        answer:
          'No — this chat panel is an illustrative, client-side demonstration with predefined responses to showcase conversational flow. It does not connect to any live AI service or proprietary Pyoda system.',
      },
    ] satisfies InternshipPrompt[],
  },

  projectCategories: [
    'All',
    'Artificial Intelligence',
    'Computer Vision',
    'Data Analytics',
    'Full-Stack Development',
    'Database Systems',
  ] satisfies ProjectCategory[],

  projects: [
    {
      id: 'blinkit-bi-analysis',
      number: '01',
      title: 'Blinkit Business Intelligence Analysis',
      shortTitle: 'Blinkit BI',
      category: 'Data Analytics & Business Intelligence',
      filterCategories: ['Data Analytics'],
      status: 'Completed',
      accent: '#E8D6BE',
      accentSoft: 'rgba(232, 214, 190, 0.14)',
      description:
        "An interactive business intelligence project focused on analyzing Blinkit's retail data, identifying sales patterns and understanding business performance through Power BI dashboards.",
      highlights: [
        'Retail data analysis',
        'Data cleaning and preparation',
        'Business intelligence',
        'Interactive dashboard development',
        'KPI visualization',
        'Sales pattern analysis',
        'Data-driven decision-making',
      ],
      techStack: [
        'Power BI',
        'Data Analytics',
        'Business Intelligence',
        'Data Visualization',
      ],
      visualType: 'blinkit',
      layoutSpan: 'lg:col-span-7',
      architectureFlow: [
        'Retail Dataset',
        'Data Cleaning',
        'Modeling & KPIs',
        'Power BI Visuals',
        'Business Insights',
      ],
      caseStudy: {
        overview:
          "This project explores retail transaction data associated with Blinkit using Power BI. Rather than presenting static spreadsheets, it transforms raw records into an interactive analytical surface that helps stakeholders inspect sales patterns, category behavior, and outlet performance.",
        sections: [
          {
            label: 'Business Problem',
            content:
              'Retail operations generate multi-dimensional sales records spanning products, outlets, customer preferences, and periods. Without structured visual reporting, identifying patterns and prioritizing decisions becomes slow and error-prone.',
          },
          {
            label: 'Project Objective',
            content:
              'Design an interactive Power BI dashboard suite that organizes retail data into clear KPIs, supports exploratory filtering, and highlights sales distribution patterns across categories and business dimensions.',
          },
          {
            label: 'Data Preparation',
            content:
              'Structured preprocessing focused on cleaning inconsistencies, standardizing categorical labels, validating numeric fields, and preparing relational tables suitable for reliable dashboard aggregation.',
            bullets: [
              'Standardized raw attribute formats and missing values.',
              'Organized dimensions and measures for interactive slicing.',
              'Verified consistency across visual aggregations.',
            ],
          },
          {
            label: 'Dashboard Development',
            content:
              'Built an interactive multi-visual reporting view in Power BI emphasizing visual hierarchy, uncluttered cards, intuitive slicing, and readable comparison charts.',
          },
          {
            label: 'Visualization Approach',
            content:
              'Combined high-level KPI cards with categorical breakdowns, comparative bar charts, and proportional views so decision-makers can move from summary indicators to granular patterns. Note: any charts rendered in the portfolio preview use clearly labeled sample placeholder shapes, not real Blinkit financial figures.',
          },
          {
            label: 'Business Insights',
            content:
              'The workflow establishes a repeatable foundation for examining category performance, outlet-level variation, and demand patterns. Specific verified numeric findings are intentionally omitted here until actual exported report values are added.',
          },
          {
            label: 'Tools & Technologies',
            content:
              'Power BI for interactive modeling and reporting, complemented by core Data Analytics, Business Intelligence, and Data Visualization practices.',
          },
        ],
      },
      githubUrl: '',
      liveDemoUrl: '',
      screenshots: [],
      verifiedResults: [],
    },
    {
      id: 'unused-medicine-donation',
      number: '02',
      title: 'Unused Medicine Donation System',
      shortTitle: 'Medicine Donation',
      category: 'Full-Stack Development & Database Management',
      filterCategories: ['Full-Stack Development', 'Database Systems'],
      status: 'Completed',
      accent: '#9EC5B2',
      accentSoft: 'rgba(158, 197, 178, 0.14)',
      description:
        'A database-driven application designed to reduce medicine wastage by facilitating the donation, management and allocation of unused medicines through a structured digital platform.',
      highlights: [
        'Admin portal',
        'User portal',
        'Donor management',
        'Medicine management',
        'Donation tracking',
        'Medicine request management',
        'Allocation management',
        'Database CRUD operations',
        'Relational database design',
      ],
      techStack: ['Python', 'Flask', 'MySQL', 'SQL', 'HTML', 'CSS', 'Bootstrap'],
      visualType: 'medicine',
      layoutSpan: 'lg:col-span-5',
      architectureFlow: [
        'Donor',
        'Medicine Donation',
        'Database',
        'Admin Verification',
        'Allocation',
      ],
      caseStudy: {
        overview:
          'A full-stack, relational database-backed web application that connects medicine donors, requests, and administrative verification in one structured workflow. Note: this is an academic software project — it does not claim clinical validation or real-world medicine distribution deployment.',
        sections: [
          {
            label: 'Social Problem',
            content:
              'Usable, unexpired medicines often remain unused in households while communities face accessibility gaps. Unstructured coordination makes it difficult to track available supplies, verify entries, and allocate donations transparently.',
          },
          {
            label: 'Project Objective',
            content:
              'Build a reliable, structured web platform powered by a relational database to log unused medicine donations, support review by administrators, track requests, and manage allocations systematically.',
          },
          {
            label: 'Database Design',
            content:
              'Designed a normalized MySQL schema linking donors, medicines, donation records, recipient requests, and allocation states through clear primary and foreign key relationships.',
            bullets: [
              'Structured entities for donors, users, medicines, and requests.',
              'Consistent tracking across submission, verification, and allocation stages.',
              'SQL queries supporting filtering, updates, and record integrity.',
            ],
          },
          {
            label: 'Application Architecture',
            content:
              'Implemented a Flask backend bridging responsive HTML/CSS/Bootstrap interfaces with MySQL persistence, cleanly separating user-facing donation/request flows from administrative oversight.',
          },
          {
            label: 'Admin & User Workflows',
            content:
              'Users can submit medicine donation details and browse or place requests, while administrators review donated entries, manage records, and oversee allocation decisions inside the admin portal.',
          },
          {
            label: 'CRUD Operations',
            content:
              'Complete Create, Read, Update, and Delete workflows govern donors, medicine inventory entries, donation logs, request records, and allocation updates.',
          },
          {
            label: 'Technologies Used',
            content:
              'Python and Flask for server-side logic, MySQL and SQL for relational data management, and HTML, CSS, and Bootstrap for responsive user and admin portals.',
          },
          {
            label: 'Potential Social Impact',
            content:
              'Demonstrates how structured digital platforms and relational data integrity can support waste-reduction initiatives and community-oriented resource coordination. Real-world deployment would require regulatory and medical compliance.',
          },
        ],
      },
      githubUrl: '',
      liveDemoUrl: '',
      screenshots: [],
      verifiedResults: [],
    },
    {
      id: 'road-damage-detection-yolo',
      number: '03',
      title: 'Road Damage Detection Using YOLO',
      shortTitle: 'Road Damage YOLO',
      category: 'Artificial Intelligence & Computer Vision',
      filterCategories: ['Artificial Intelligence', 'Computer Vision'],
      status: 'Completed',
      accent: '#B83255',
      accentSoft: 'rgba(184, 50, 85, 0.16)',
      description:
        'A computer vision project using YOLO-based object detection to identify road damage from visual inputs, exploring the potential of AI-assisted road infrastructure monitoring.',
      highlights: [
        'Computer vision',
        'Image preprocessing',
        'Object detection',
        'YOLO-based detection',
        'Road damage identification',
        'Model evaluation',
      ],
      techStack: [
        'Python',
        'YOLO',
        'Computer Vision',
        'Deep Learning',
        'Object Detection',
      ],
      visualType: 'yolo',
      layoutSpan: 'lg:col-span-12',
      architectureFlow: [
        'Visual Input',
        'Image Preprocessing',
        'YOLO Detector',
        'Bounding Boxes',
        'Damage Assessment',
      ],
      caseStudy: {
        overview:
          'An applied deep learning and computer vision project investigating YOLO-based object detection for identifying road surface damage from imagery, designed to illustrate how automated perception can assist infrastructure inspection workflows.',
        sections: [
          {
            label: 'Problem Statement',
            content:
              'Manual inspection of road surfaces across large networks is labor-intensive and inconsistent. Timely identification of damaged segments is essential for road safety and maintenance planning.',
          },
          {
            label: 'Motivation',
            content:
              'Modern single-stage object detection architectures open the door to scalable visual monitoring, enabling software systems to highlight candidate regions of road distress from captured frames.',
          },
          {
            label: 'Dataset Preparation',
            content:
              'Visual inputs require structured annotation, format consistency, and preprocessing before training and evaluation. Specific dataset counts and splits are intentionally left unstated until verified metrics are supplied.',
          },
          {
            label: 'Detection Methodology',
            content:
              'Utilizes YOLO-based object detection to localize and classify road damage regions in visual frames, pairing bounding-box predictions with visual inspection overlays. Note: portfolio preview detections are strictly illustrative simulations.',
          },
          {
            label: 'Model Workflow',
            content:
              'End-to-end flow proceeds from input capture and preprocessing through deep learning inference, bounding-box localization, and structured evaluation.',
            bullets: [
              'Preprocessed visual frames for consistent detector input.',
              'Generated localized region proposals via YOLO-based detection.',
              'Evaluated predictions qualitatively and structurally without claiming unverified benchmarks.',
            ],
          },
          {
            label: 'Potential Applications',
            content:
              'Supports conceptual use cases in smart-city infrastructure monitoring, maintenance prioritization, and camera-assisted road condition auditing.',
          },
        ],
      },
      githubUrl: '',
      liveDemoUrl: '',
      screenshots: [],
      verifiedResults: [],
    },
  ] satisfies Project[],

  research: [
    {
      id: 'optimization-techniques',
      number: '01',
      title: 'Optimization Techniques',
      status: 'Research in Progress',
      area: 'Optimization and Computational Intelligence',
      accent: '#B7A9CC',
      description:
        'Currently exploring optimization techniques and their potential to improve computational efficiency, model performance and intelligent decision-making systems.',
      interests: [
        'Optimization algorithms',
        'Computational efficiency',
        'Algorithm performance',
        'Intelligent optimization strategies',
        'Mathematical and computational approaches',
      ],
      visualType: 'optimization',
      documentUrl: '',
    },
    {
      id: 'financial-sentiment-nlp',
      number: '02',
      title: 'Financial Sentiment Analysis Using NLP',
      status: 'Research in Progress',
      area: 'Natural Language Processing and Financial Intelligence',
      accent: '#D8A5B5',
      description:
        'Currently working on financial sentiment analysis using Natural Language Processing, with a focus on understanding sentiment, contextual meaning and linguistic cues in financial text.',
      interests: [
        'Financial text analysis',
        'Sentiment classification',
        'Natural Language Processing',
        'Contextual understanding',
        'Sarcasm detection',
        'Negation handling',
        'Emoji interpretation',
        'Multilingual text handling',
        'Linguistic cue enrichment',
        'Model robustness and evaluation',
      ],
      visualType: 'nlp',
      pipeline: [
        'Financial Text',
        'Text Processing',
        'Linguistic Cue Analysis',
        'NLP Model',
        'Sentiment Classification',
      ],
      documentUrl: '',
    },
  ] satisfies ResearchItem[],

  /** Illustrative predefined examples for the NLP demo — not a live research model */
  sentimentExamples: [
    {
      id: 'ex-pos',
      text: 'Quarterly operating margin expanded steadily despite rising logistics costs 📈',
      sentiment: 'Positive',
      cues: [
        { token: 'expanded steadily', note: 'Growth indicator', tone: 'pos' },
        { token: 'despite rising', note: 'Contrast / resilience cue', tone: 'neu' },
        { token: '📈', note: 'Emoji reinforcing upward outlook', tone: 'pos' },
      ],
      explanation:
        'Positive financial tone signaled by steady expansion alongside resilience to cost headwinds and an upward-trend emoji.',
    },
    {
      id: 'ex-neg',
      text: 'Oh brilliant, another delayed earnings guidance right before market close — not encouraging at all.',
      sentiment: 'Negative',
      cues: [
        { token: 'Oh brilliant', note: 'Sarcasm cue (inverted polarity)', tone: 'neg' },
        { token: 'delayed earnings guidance', note: 'Uncertainty signal', tone: 'neg' },
        { token: 'not encouraging', note: 'Negation flipping positive word', tone: 'neg' },
      ],
      explanation:
        'Surface word "brilliant" is inverted by sarcastic context, while negation flips "encouraging" into a negative sentiment signal.',
    },
    {
      id: 'ex-neu',
      text: 'The board maintained its existing capital allocation schedule pending next quarter review.',
      sentiment: 'Neutral',
      cues: [
        { token: 'maintained', note: 'Continuity / unchanged state', tone: 'neu' },
        { token: 'existing schedule', note: 'Procedural phrasing', tone: 'neu' },
        { token: 'pending review', note: 'Deferred judgment', tone: 'neu' },
      ],
      explanation:
        'Factual, procedural statement describing continuity without explicit bullish or bearish polarity.',
    },
    {
      id: 'ex-multi',
      text: 'Revenue did not drop as sharply as feared, though margins remain slightly compressed.',
      sentiment: 'Neutral',
      cues: [
        { token: 'did not drop as sharply', note: 'Negation tempering downside', tone: 'pos' },
        { token: 'though', note: 'Discourse contrast marker', tone: 'neu' },
        { token: 'slightly compressed', note: 'Mild negative pressure', tone: 'neg' },
      ],
      explanation:
        'Mixed financial cues balance tempered downside risk against mild margin pressure, illustrating why contextual framing matters.',
    },
  ] satisfies SentimentExample[],

  skillCategories: [
    'All',
    'Programming & Development',
    'AI & Machine Learning',
    'Data Science & Analytics',
    'Database & Cloud',
    'Web & Tools',
  ] satisfies SkillCategory[],

  skills: [
    // Programming & Development
    {
      name: 'Python',
      category: 'Programming & Development',
      purpose: 'Primary language for data science, machine learning, computer vision, NLP experiments, and Flask web backends.',
      relatedProjectIds: ['unused-medicine-donation', 'road-damage-detection-yolo'],
      accent: '#E8D6BE',
    },
    {
      name: 'SQL',
      category: 'Programming & Development',
      purpose: 'Relational querying, schema design, data filtering, and structured CRUD operations.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#D8A5B5',
    },
    {
      name: 'HTML5',
      category: 'Programming & Development',
      purpose: 'Semantic document markup and accessible structure for web applications.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#B7A9CC',
    },
    {
      name: 'CSS3',
      category: 'Programming & Development',
      purpose: 'Responsive styling, visual hierarchy, layouts, and interface polish.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#D9D9E3',
    },

    // AI & Machine Learning
    {
      name: 'Agentic AI',
      category: 'AI & Machine Learning',
      purpose: 'Explored hands-on during the Pyoda internship while building an Agentic AI chatbot.',
      relatedProjectIds: [],
      accent: '#D8A5B5',
    },
    {
      name: 'Machine Learning',
      category: 'AI & Machine Learning',
      purpose: 'Core academic and project foundation for predictive modeling and evaluation.',
      relatedProjectIds: ['road-damage-detection-yolo'],
      accent: '#B7A9CC',
    },
    {
      name: 'Deep Learning',
      category: 'AI & Machine Learning',
      purpose: 'Neural modeling foundations supporting computer vision and NLP research directions.',
      relatedProjectIds: ['road-damage-detection-yolo'],
      accent: '#B83255',
    },
    {
      name: 'Natural Language Processing',
      category: 'AI & Machine Learning',
      purpose: 'Focus area of ongoing research in financial sentiment analysis and linguistic cues.',
      relatedProjectIds: [],
      accent: '#D8A5B5',
    },
    {
      name: 'Computer Vision',
      category: 'AI & Machine Learning',
      purpose: 'Image preprocessing and object detection explored in road damage identification.',
      relatedProjectIds: ['road-damage-detection-yolo'],
      accent: '#B83255',
    },
    {
      name: 'YOLO',
      category: 'AI & Machine Learning',
      purpose: 'Single-stage object detection applied to identify road surface damage from imagery.',
      relatedProjectIds: ['road-damage-detection-yolo'],
      accent: '#B83255',
    },
    {
      name: 'scikit-learn',
      category: 'AI & Machine Learning',
      purpose: 'Classical machine learning pipelines, preprocessing helpers, and evaluation metrics.',
      relatedProjectIds: [],
      accent: '#E8D6BE',
    },

    // Data Science & Analytics
    {
      name: 'Pandas',
      category: 'Data Science & Analytics',
      purpose: 'Tabular data wrangling, cleaning, transformation, and exploratory analysis in Python.',
      relatedProjectIds: ['blinkit-bi-analysis'],
      accent: '#E8D6BE',
    },
    {
      name: 'NumPy',
      category: 'Data Science & Analytics',
      purpose: 'Numerical computing, array operations, and mathematical foundations.',
      relatedProjectIds: [],
      accent: '#B7A9CC',
    },
    {
      name: 'Matplotlib',
      category: 'Data Science & Analytics',
      purpose: 'Analytical plotting and exploratory visualization for data science workflows.',
      relatedProjectIds: [],
      accent: '#D9D9E3',
    },
    {
      name: 'Power BI',
      category: 'Data Science & Analytics',
      purpose: 'Interactive dashboard design and business intelligence reporting for retail analysis.',
      relatedProjectIds: ['blinkit-bi-analysis'],
      accent: '#E8D6BE',
    },
    {
      name: 'Microsoft Excel',
      category: 'Data Science & Analytics',
      purpose: 'Spreadsheet exploration, initial cleaning, summaries, and quick analytical checks.',
      relatedProjectIds: ['blinkit-bi-analysis'],
      accent: '#9EC5B2',
    },
    {
      name: 'Data Preprocessing',
      category: 'Data Science & Analytics',
      purpose: 'Cleaning, normalizing, validating, and preparing raw datasets for modeling and BI.',
      relatedProjectIds: ['blinkit-bi-analysis', 'road-damage-detection-yolo'],
      accent: '#D8A5B5',
    },
    {
      name: 'Data Visualization',
      category: 'Data Science & Analytics',
      purpose: 'Turning analytical findings into clear, uncluttered visual narratives.',
      relatedProjectIds: ['blinkit-bi-analysis'],
      accent: '#E8D6BE',
    },

    // Database & Cloud
    {
      name: 'MySQL',
      category: 'Database & Cloud',
      purpose: 'Relational database engine backing the Unused Medicine Donation System.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#9EC5B2',
    },
    {
      name: 'MongoDB',
      category: 'Database & Cloud',
      purpose: 'Document-oriented NoSQL database exposure in academic coursework.',
      relatedProjectIds: [],
      accent: '#9EC5B2',
    },
    {
      name: 'MongoDB Compass',
      category: 'Database & Cloud',
      purpose: 'Visual interface for exploring collections, documents, and query results in MongoDB.',
      relatedProjectIds: [],
      accent: '#9EC5B2',
    },
    {
      name: 'AWS DynamoDB',
      category: 'Database & Cloud',
      purpose: 'Academic exposure to managed cloud key-value and document data storage.',
      relatedProjectIds: [],
      accent: '#E8D6BE',
    },

    // Web & Tools
    {
      name: 'Flask',
      category: 'Web & Tools',
      purpose: 'Lightweight Python web framework powering backend routes and database views.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#D9D9E3',
    },
    {
      name: 'Bootstrap',
      category: 'Web & Tools',
      purpose: 'Responsive UI component framework used in the medicine donation web portals.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#B7A9CC',
    },
    {
      name: 'VS Code',
      category: 'Web & Tools',
      purpose: 'Primary code editor for Python, web development, and project organization.',
      relatedProjectIds: ['unused-medicine-donation', 'road-damage-detection-yolo'],
      accent: '#B7A9CC',
    },
    {
      name: 'MySQL Workbench',
      category: 'Web & Tools',
      purpose: 'Visual database modeling, schema design, and SQL query inspection.',
      relatedProjectIds: ['unused-medicine-donation'],
      accent: '#9EC5B2',
    },
    {
      name: 'Google Colab',
      category: 'Web & Tools',
      purpose: 'Cloud notebook environment for running Python, deep learning, and CV experiments.',
      relatedProjectIds: ['road-damage-detection-yolo'],
      accent: '#E8D6BE',
    },
    {
      name: 'Jupyter Notebook',
      category: 'Web & Tools',
      purpose: 'Interactive notebook workspace for exploration, prototyping, and documenting analysis.',
      relatedProjectIds: ['road-damage-detection-yolo'],
      accent: '#D8A5B5',
    },
    {
      name: 'Canva',
      category: 'Web & Tools',
      purpose: 'Visual presentation layout, editorial graphics, and academic slide design.',
      relatedProjectIds: [],
      accent: '#D8A5B5',
    },
  ] satisfies SkillItem[],

  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'projects', label: 'Projects' },
    { id: 'experience', label: 'Experience' },
    { id: 'research', label: 'Research' },
    { id: 'academics', label: 'Academics' },
    { id: 'skills', label: 'Skills' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' },
  ] as const,

  assistantSuggestions: [
    'Who is Tejaswisri?',
    'What projects has she completed?',
    'What is her CGPA?',
    'Where does she study?',
    'When will she graduate?',
    'Where did she complete her internship?',
    'What research is she working on?',
    'What technologies does she use?',
    'Is she open to work?',
    'How can I contact her?',
  ],
}

export type NavSectionId = (typeof PORTFOLIO_DATA.navLinks)[number]['id']

/** Derived dynamic statistics — never hardcoded duplicates */
export const DERIVED_STATS = {
  cgpa: PORTFOLIO_DATA.personal.cgpa,
  projectCount: PORTFOLIO_DATA.projects.length,
  researchCount: PORTFOLIO_DATA.research.length,
  internshipMonths: PORTFOLIO_DATA.experience.durationNumeric,
}

export function formatCount(num: number): string {
  return num < 10 ? `0${num}` : `${num}`
}
