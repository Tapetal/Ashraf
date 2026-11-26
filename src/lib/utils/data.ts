export const me = {
  name:       'Ashraf Aminu',
  title:      'Full Stack Developer | Project Manager: Technology & Engineering Delivery',
  tagline:    'Building software, delivering products, and solving real problems.',
  bio:        'I am a Full Stack Developer and Technology Project Manager with practical experience delivering software products across fintech, agri-tech, Web3, inventory management, real-time systems, and AI-powered applications.',
  heroBio:    'I build scalable applications, integrate complex systems, and lead technology delivery from product requirements to deployment.',
  location:   'Abuja, FCT, Nigeria',
  email:      'aminuashraf55@gmail.com',
  github:     'https://github.com/Tapetal',
  twitter:    'https://x.com/ashraf_amyn_',
  linkedin:   'https://www.linkedin.com/in/ashraf-aminu-a81310251',
  resume:     '/resume.pdf',
  available:  true,
  phone:      '+2347040762509',
  website:    'https://ashraf-aminu.vercel.app',
};

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'JavaScript', 'Python', 'C#', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Next.js', 'Vue 3', 'SvelteKit', 'Redux', 'Tailwind CSS', 'Jest', 'React Testing Library'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'Django', 'Flask', 'REST API design and integration'],
  },
  {
    title: 'Databases',
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQL Server', 'Firebase', 'Supabase'],
  },
  {
    title: 'Cloud & DevOps',
    skills: ['AWS', 'Google Cloud', 'Vercel', 'Render', 'Git', 'GitHub'],
  },
  {
    title: 'AI & Specialised',
    skills: ['RAG', 'SentenceTransformers', 'ChromaDB', 'Groq API', 'WebSockets', 'Socket.IO', 'Hedera SDK', 'JWT', 'Monnify'],
  },
  {
    title: 'Product & Delivery',
    skills: ['Agile delivery', 'Sprint planning', 'BRD authoring', 'UI/UX coordination', 'QA coordination', 'Release management', 'Trello', 'Zoho Workplace'],
  },
];

export const skills = skillGroups.flatMap((group) => group.skills);

export interface Project {
  id:          string;
  title:       string;
  description: string;
  longDesc:    string;
  tags:        string[];
  category:    'fullstack' | 'frontend' | 'realtime' | 'security' | 'mobile' | 'desktop';
  accent:      string;
  icon:        string;
  demo?:       string;
  repo?:       string;
  featured:    boolean;
  year:        number;
}

export const projects: Project[] = [
  {
    id:          'tapetalai',
    title:       'TapetalAI',
    description: 'A personal AI operating system for WhatsApp and Telegram.',
    longDesc:    'TapetalAI connects a personal knowledge base with live web search, document ingestion, semantic retrieval, and conversational interfaces in WhatsApp and Telegram.',
    tags:        ['Python', 'SentenceTransformers', 'ChromaDB', 'Groq', 'Llama 3.1', 'WAHA', 'Telegram'],
    category:    'fullstack',
    accent:      '#10b981',
    icon:        'AI',
    featured:    true,
    year:        2026,
  },
  {
    id:          'tapetrics',
    title:       'Tapetrics / SentinelX',
    description: 'Real-time analytics dashboard with live WebSocket streams.',
    longDesc:    'A real-time analytics dashboard featuring live WebSocket data streams and performance-optimised charts. Includes React/TypeScript and Vue 3 implementations.',
    tags:        ['React', 'TypeScript', 'Vue 3', 'Pinia', 'ECharts', 'WebSockets'],
    category:    'realtime',
    accent:      '#06b6d4',
    icon:        'RT',
    demo:        'https://tapetrics.vercel.app/',
    repo:        'https://github.com/Tapetal/hng-stage5A-tapetrics',
    featured:    true,
    year:        2025,
  },
  {
    id:          'circle-save',
    title:       'Circle Save',
    description: 'Full-stack rotational savings platform with scheduled payouts.',
    longDesc:    'A rotational savings group platform with automated payout scheduling, KYC verification, multi-role dashboards, and Monnify payment processing across AWS-backed infrastructure.',
    tags:        ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB', 'AWS', 'Monnify'],
    category:    'fullstack',
    accent:      '#f59e0b',
    icon:        'CS',
    demo:        'https://circle-save.onrender.com',
    repo:        'https://github.com/Tapetal/Circle-Save',
    featured:    true,
    year:        2025,
  },
  {
    id:          'ticketproof',
    title:       'TicketProof',
    description: 'Blockchain event ticketing with NFT tickets and wallet verification.',
    longDesc:    'A blockchain-based event ticketing platform using NFT tickets on Hedera and HashConnect wallet verification at event entry to reduce ticket counterfeiting.',
    tags:        ['Next.js', 'TypeScript', 'Hedera SDK', 'Express.js', 'Firebase', 'HashConnect'],
    category:    'fullstack',
    accent:      '#8b5cf6',
    icon:        'NFT',
    demo:        'https://ticketproof.vercel.app',
    repo:        'https://github.com/Tapetal/TicketProof',
    featured:    true,
    year:        2024,
  },
  {
    id:          'invora',
    title:       'Invora',
    description: 'Inventory management with real-time stock tracking and reporting.',
    longDesc:    'A web-based inventory system featuring role-based access control, real-time stock tracking, and PDF/Excel report generation.',
    tags:        ['React', 'TypeScript', 'Node.js', 'Express', 'MongoDB'],
    category:    'fullstack',
    accent:      '#14b8a6',
    icon:        'IV',
    demo:        'https://invora-demo.vercel.app/',
    repo:        'https://github.com/Tapetal/Inventory-Management-System',
    featured:    false,
    year:        2024,
  },
  {
    id:          'whisperbox',
    title:       'WhisperBox',
    description: 'Encrypted real-time messaging application.',
    longDesc:    'An end-to-end encrypted messaging application with real-time message delivery through WebSockets.',
    tags:        ['Next.js', 'TypeScript', 'WebSockets'],
    category:    'security',
    accent:      '#6366f1',
    icon:        'WB',
    featured:    false,
    year:        2024,
  },
  {
    id:          'miramar-sg',
    title:       'Miramar-SG',
    description: 'Hotel booking platform for room discovery and reservations.',
    longDesc:    'A hotel booking platform for room discovery, reservations, and booking management.',
    tags:        ['Python', 'HTML', 'CSS', 'JavaScript', 'SQL'],
    category:    'fullstack',
    accent:      '#ec4899',
    icon:        'M',
    demo:        'https://miramar-sg.onrender.com/',
    repo:        'https://github.com/Tapetal/Miramar-SG',
    featured:    false,
    year:        2023,
  },
  {
    id:          'animehub',
    title:       'AnimeHub',
    description: 'Windows desktop anime browser and download manager.',
    longDesc:    'A Windows desktop application for anime discovery and downloads, with real-time download tracking and Jikan/MyAnimeList API integration.',
    tags:        ['Python', 'CustomTkinter', 'Jikan API'],
    category:    'desktop',
    accent:      '#ef4444',
    icon:        'AH',
    featured:    false,
    year:        2025,
  },
];

export const timeline = [
  {
    year: '2026',
    title:       'Project Manager: Technology & Engineering Delivery',
    company: 'NOMA Service Consolidated Ltd',
    location: 'Abuja, FCT, Nigeria',
    period: 'April 2026 - Present',
    desc: 'Promoted from Engineering & Technology Intern to lead the delivery of technology products and integrations.',
    highlights: [
      'Manage the full delivery lifecycle of the Farmer Light App, covering AI crop advisory, digital wallet services, ATM card management, and commodity sales.',
      'Coordinate integrations across FCMB, Rova, and Flutterwave.',
      'Lead integration of the YAPU Solutions climate-risk API and author the Farmer Light App Product Paper.',
      'Coordinate UI/UX handoffs, sprint-ready tasks, QA, bug resolution, deployment schedules, Trello trackers, release notes, and weekly delivery reports.'
    ],
    accent: '#10b981'
  },
  {
    year: '2025',
    title: 'IT Support & Data Management Intern',
    company: 'Nigerian Shippers\' Council',
    location: 'Abuja, FCT, Nigeria',
    period: 'March 2025 - Oct 2025',
    desc: 'Combined full-stack product delivery with IT support and data management across departments.',
    highlights: [
      'Spearheaded a full-stack inventory management system that replaced manual paper-based tracking.',
      'Reduced system latency by 20% through database indexing and query restructuring.',
      'Supported access control, user accounts, and internal digital workflows.'
    ],
    accent: '#8b5cf6'
  },
  {
    year: '2024',
    title: 'Frontend Developer Intern',
    company: 'Comsoft',
    location: 'Abuja',
    period: 'October 2024 - March 2025',
    desc: 'Built reusable frontend components and automated testing workflows for reliable responsive interfaces.',
    highlights: [
      'Architected and deployed React and TypeScript components, reducing development cycles by 20%.',
      'Engineered Jest and React Testing Library workflows, increasing code reliability by 15%.',
      'Built responsive Tailwind CSS interfaces and established consistent design patterns.'
    ],
    accent: '#f59e0b'
  }
];

export const education = [
  {
    degree: 'BSc, Information Technology (Honours)',
    institution: 'Lincoln University College',
    period: 'Expected 2026',
    status: 'Expected'
  },
  {
    degree: 'Advanced Diploma in Software Engineering (ADSE)',
    institution: 'Aptech Computer Education, Abuja',
    period: 'September 2022 - September 2024',
    status: 'Completed'
  },
  {
    degree: 'Diploma in Information System Management (DISM)',
    institution: 'Aptech Computer Education, Abuja',
    period: 'September 2022 - September 2024',
    status: 'Completed'
  }
];

export const achievements = [
  'Promoted from Engineering & Technology Intern to Project Manager at NOMA Service Consolidated Ltd.',
  'Reduced database query latency by 20% through optimisation at Nigerian Shippers\' Council.',
  'Reduced UI development cycle time by 20% through reusable component architecture at Comsoft.',
  'Increased code reliability by 15% through automated Jest and React Testing Library workflows.'
];

export interface ProjectCaseStudy {
  problem: string;
  approach: string;
  details: string[];
  implementation: string;
}

export const projectCaseStudies: Record<string, ProjectCaseStudy> = {
  tapetalai: {
    problem: 'Notes, documents, and useful web information are difficult to search together when they are spread across folders and apps.',
    approach: 'TapetalAI makes an Obsidian-based personal knowledge repository accessible from WhatsApp and Telegram, combining retrieval from personal documents with optional live web search.',
    details: [
      'Question answering over a personal knowledge base using retrieval-augmented generation.',
      'Document ingestion, text extraction, chunking, local embeddings, and ChromaDB vector storage.',
      'Semantic retrieval followed by response generation with the Groq API and Llama 3.1 8B.',
      'Obsidian vault monitoring and automatic re-indexing when notes change.',
      'Messaging workflows for document uploads, note creation, web search, and hybrid search.'
    ],
    implementation: 'Modular Python components cover configuration, embeddings, vault management, the AI pipeline, Telegram, the WAHA WhatsApp bridge, and the application entry point. The local knowledge repository and embeddings may be stored locally; prompts and retrieved context sent to Groq are processed by an external API provider.'
  },
  tapetrics: {
    problem: 'Analytics dashboards need to present changing data clearly without losing responsiveness as live updates arrive.',
    approach: 'Tapetrics / SentinelX presents live WebSocket data streams and performance-optimised charts in two frontend implementations.',
    details: [
      'Real-time data updates delivered through WebSockets.',
      'Chart-focused analytics dashboard and responsive presentation.',
      'Separate React and TypeScript implementation and Vue 3 implementation using Pinia and ECharts.'
    ],
    implementation: 'The project explores real-time data presentation through two frontend architectures. Technologies include React, TypeScript, Vue 3, Pinia, ECharts, and WebSockets.'
  },
  'circle-save': {
    problem: 'Rotational savings groups need a way to coordinate contributions, member verification, and scheduled payouts.',
    approach: 'Circle Save is a full-stack platform with multi-role dashboards, KYC verification, payout scheduling, and payment processing.',
    details: [
      'Rotational savings group workflows.',
      'Automated payout scheduling and KYC verification.',
      'Multi-role dashboards and Monnify payment processing.',
      'AWS services include Cognito, S3, Amplify, and CloudWatch.'
    ],
    implementation: 'The application uses a React and TypeScript frontend with a Node.js and Express backend, MongoDB data storage, AWS services, and Monnify payment integration.'
  },
  ticketproof: {
    problem: 'Event tickets can be counterfeited, making ticket authenticity at entry difficult to establish.',
    approach: 'TicketProof uses NFT tickets on Hedera and a HashConnect wallet verification flow at event entry to reduce ticket counterfeiting.',
    details: [
      'NFT-based event ticketing on Hedera.',
      'HashConnect wallet verification at event entry.',
      'Web application with a supporting Express.js backend and Firebase.'
    ],
    implementation: 'The stack includes Next.js, TypeScript, Hedera SDK, Express.js, Firebase, and HashConnect.'
  },
  invora: {
    problem: 'Inventory operations need accurate stock visibility, controlled access, and useful reporting.',
    approach: 'Invora provides a web-based inventory management system with role-based access, real-time stock tracking, and exportable reports.',
    details: [
      'Role-based access control for inventory workflows.',
      'Real-time stock tracking.',
      'PDF and Excel report generation.'
    ],
    implementation: 'The full-stack application uses React and TypeScript, Node.js, Express, and MongoDB.'
  },
  whisperbox: {
    problem: 'Messaging applications need to deliver messages in real time while protecting message contents.',
    approach: 'WhisperBox is an end-to-end encrypted messaging application with real-time delivery through WebSockets.',
    details: [
      'End-to-end encrypted messaging.',
      'Real-time message delivery through WebSockets.'
    ],
    implementation: 'The application is built with Next.js, TypeScript, and WebSockets.'
  },
  'miramar-sg': {
    problem: 'Guests need a straightforward way to discover rooms, make reservations, and manage hotel bookings.',
    approach: 'Miramar-SG is a hotel booking platform focused on room discovery, reservations, and booking management.',
    details: [
      'Room discovery.',
      'Reservation and booking management.'
    ],
    implementation: 'The project uses Python, HTML, CSS, JavaScript, and SQL.'
  },
  animehub: {
    problem: 'Anime discovery and download management can involve switching between metadata and download tools.',
    approach: 'AnimeHub brings anime browsing, Jikan API metadata, and download tracking into a Windows desktop application.',
    details: [
      'Anime discovery and metadata via the Jikan API, including MyAnimeList information.',
      'Download manager with real-time download tracking.'
    ],
    implementation: 'The Windows desktop application is built with Python and CustomTkinter and integrates the Jikan API.'
  }
};