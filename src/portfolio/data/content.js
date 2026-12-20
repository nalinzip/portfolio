export const personalInfo = {
  name: "Nunnalin Heimvichit",
  title: "Software Development & AI/ML & KR-TH Translator",
  email: "nunnalin.h@gmail.com",
  github: "github.com/nalinzip",
  linkedin: "linkedin.com/in/nunnalin-heimvichit",
  bio: "I'm Nunnalin, also known as Nalin or 나린. I'm an EGPP full-scholarship recipient at Ewha Womans University, where I completed my Computer Science and Engineering coursework in December 2026 and expect to graduate in February 2027. I'm interested in applied AI, machine learning, natural language processing, and full-stack development, especially in building useful, accessible software across languages and cultures."
};

export const education = {
  university: "Ewha Womans University",
  location: "Republic of Korea",
  degree: "Bachelor of Engineering",
  major: "Computer Science and Engineering",
  period: "2023 - February 2027 (expected)",
  courseworks: [
    "Computer Architecture",
    "Programming",
    "Linear Algebra",
    "Open Software Platform",
    "Data Structure",
    "Cloud Computing",
    "Database",
    "Operating System",
    "Software Engineering"
  ],
  honors: [
    "EGPP (Ewha Global Partnership Program) Scholarship Recipient",
    "EGPP Scholarship Mentor – Fall 2024"
  ]
};

export const projects = [
  {
    id: "capstone-project",
    title: "Talkativ: AI-Powered Korean Conversation Coaching Platform",
    description: "Context-aware avatar-based conversational simulation and coaching system that helps multinational users improve Korean communication skills.",
    tech: ["React", "FastAPI", "MySQL", "CLOVA STT/TTS", "HyperCLOVA X", "KoNLPy", "FAISS", "XGBoost"],
    year: "Fall 2025 - Spring 2026",
    role: "AI Engineer, Full-Stack Developer & UX/UI Designer",
    links: [
      { name: "GitHub Repo", url: "https://github.com/HajarFazillah/SEAquence" },
    ],
    images: [],
    details: {
      overview: "Capstone Design Project focused on an AI-powered, context-aware avatar conversation simulator for Korean communication coaching. The project was selected as one of eight recognized projects by Ewha's Department of Computer Science & Engineering.",
      features: [
        "Built NLP pipelines for politeness analysis, grammar correction, native expression recommendation, and mistake pattern analysis",
        "Used HyperCLOVA X, KoNLPy, sentence-transformers, and scikit-learn for Korean language feedback",
        "Integrated RESTful APIs between the frontend and AI backend",
        "Built avatar-based conversation practice with CLOVA speech recognition and synthesis",
        "Built dialogue retrieval with AI-Hub data, sentence-transformers, FAISS, and KMeans, with logistic regression and XGBoost re-ranking",
        "Stored conversation summaries without retaining original audio",
        "Received an Honorable Mention as one of eight award-winning teams out of more than 40"
      ],
      challenges: "Designing feedback that is linguistically useful, context-aware, and fast enough for a simulated conversation flow.",
      learnings: "Gained hands-on experience building LLM-backed Korean NLP features, connecting AI services through REST APIs, and designing coaching UX for multilingual users."
    }
  },
  {
    id: "kradong",
    title: "Kradong - Employee Skill Matching Solution",
    description: "Banpu Employee Skill Matching Machine Learning Solution for matching employee skills with organizational needs.",
    tech: ["Machine Learning", "Python", "Data Science"],
    year: "Spring 2025",
    role: "Machine Learning Engineer",
    images: [],
    details: {
      overview: "Developed a machine learning solution for Banpu to match employee skills with organizational requirements, improving workforce allocation and development.",
      features: [
        "Skill-based employee matching",
        "ML-powered recommendations",
        "Data-driven workforce insights",
        "Scalable matching algorithm"
      ],
      challenges: "Processing and analyzing diverse employee skill data to create accurate matching algorithms.",
      learnings: "Deepened understanding of machine learning applications in HR tech and real-world data processing challenges."
    }
  },
  {
    id: "wewha",
    title: "WeWha: Ewha International Students Community Platform",
    description: "Community platform for Ewha international students, designed to share information and events and make campus life more accessible.",
    tech: ["React.js", "Figma", "UX/UI Design"],
    year: "Summer 2025",
    role: "Frontend Developer & UX/UI Designer",
    links: [
      { name: "GitHub Repo", url: "https://github.com/ECC-WeWha" },
      { name: "Try Demo", url: "https://wewha.netlify.app" }
    ],
    images: [
      {url: "/portfolio/images/wewha1.png", caption: "WeWha 위화"},
      {url: "/portfolio/images/wewha2.png", caption: "WeWha 위화"},
      {url: "/portfolio/images/wewha3.png", caption: "WeWha 위화"},
      {url: "/portfolio/images/wewha4.png", caption: "WeWha 위화"},
      {url: "/portfolio/images/wewha5.png", caption: "WeWha 위화"},
      {url: "/portfolio/images/wewha6.png", caption: "WeWha 위화"},
    ],
    details: {
      overview: "WeWha is a community platform for international students at Ewha Womans University. I contributed frontend development and UX/UI design to help students find campus information, events, and community resources more easily.",
      features: [
        "Information and event sharing for international students",
        "Accessible interface for navigating campus life",
        "Responsive React.js implementation",
        "UX/UI design tailored to a multilingual student community"
      ],
      challenges: "Organizing practical campus information in a way that feels approachable for students from different cultures and language backgrounds.",
      learnings: "Strengthened my ability to combine frontend development, UX writing, and interface design for a community-centered product."
    }
  },
  {
    id: "testd",
    title: "TestD - Thai-Korean Personality Test Game",
    description: "Multilingual personality test game localized from Korean into Thai and English, with custom UX/UI design and original illustrations.",
    tech: ["UX/UI Design", "Localization", "Korean-Thai Translation", "Korean-English Translation", "Illustration", "Frontend Development"],
    year: "Summer 2025",
    role: "Translator, UX/UI Designer, Illustrator, Service Planner & Frontend Developer",
    images: [
      {url: "/portfolio/images/testd1.png", caption: "test:D Figma Design"},
    ],
    links: [
      { name: "GitHub Repo", url: "https://github.com/ECC-WeWha" },
    ],
    details: {
      overview: "A fun personality test game originally in Korean, localized into both Thai and English to reach a wider audience. It features original illustrations and multilingual UX tailored to each target culture.",
      features: [
        "Korean-to-Thai localization",
        "Korean-to-English localization",
        "Custom icon illustrations",
        "Multilingual UX/UI design",
        "Frontend implementation support",
        "Service planning for personality-test gameplay"
      ],
      challenges: "Preserving tone, humor, and cultural nuance across both Thai and English translations while keeping the gameplay feel consistent.",
      learnings: "Gained hands-on experience in game localization, adapting content across two target languages simultaneously and designing UX that works for multiple locales."
    }
  },
  {
    id: "market-charity",
    title: "Software System Design: Nanum Store, Ewha Market for Charity Application",
    description: "Software system design project with UML-based application design for a charity marketplace platform. This on-campus secondhand store project at Ewha Womans University supports scholarships, facilities, student activities, and donations.",
    tech: ["UML", "Visual Paradigm", "Figma"],
    year: "Spring 2023",
    role: "Software System Designer",
    links: [
      {name: "Final Presentation", url: "https://youtu.be/Xm0G08n5c28"}
    ],
    images: [],
    details: {
      overview: "Comprehensive software system design for a charity-focused marketplace application, utilizing UML diagrams and prototyping tools.",
      features: [
        "Designed a high-fidelity mobile app prototype to help operate the store, manage inventory, and connect donations with digital records",
        "Designed an in-app incentive system that rewards donors with points and badges, converting digital rewards into real-life benefits such as discounts and opportunities",
        "Planned volunteer and part-time incentives, with contributions tracked through the app",
        "Proposed transforming the store into a self-service secondhand store using the app, smart tags, and automated flows",
        "Introduced a 24-hour smart donation box with an embedded camera to receive donations anytime on campus and automatically register items to reduce staff workload",
        "Promoted a sustainable lifestyle on campus while making store operations more efficient, data-driven, and student-friendly"
      ],
      challenges: "Designing a scalable system architecture that serves both donors and charitable organizations effectively.",
      learnings: "Strengthened understanding of software engineering principles, UML modeling, and system design methodologies."
    }
  },
  {
    id: "online-market",
    title: "Online Market Website",
    description: "Full-stack online marketplace website developed as part of the Open Software Development course.",
    tech: ["Kakao Login API", "Kakao Address API", "Flask", "Firebase", "HTML", "CSS", "JavaScript", "GitHub", "Figma"],
    year: "2024",
    role: "Full-stack Developer",
    images: [ 
      {url: "/portfolio/images/POTG.jpeg", caption: "POTG - Online Marketplace Website Screenshot"},
      {url: "/portfolio/images/POTG1.png", caption: "POTG - Online Marketplace Website Screenshot"},
      {url: "/portfolio/images/POTG2.png", caption: "POTG - Online Marketplace Website Screenshot"},
      {url: "/portfolio/images/POTG4.png", caption: "POTG - Online Marketplace Website Screenshot"},
      {url: "/portfolio/images/POTG3.png", caption: "POTG - Online Marketplace Website Screenshot"},
      {url: "/portfolio/images/POTG3.png", caption: "POTG - Online Marketplace Website Screenshot"}
    ],
    links: [
      { name: "GitHub Repo", url: "https://github.com/HongYeonLee/POTG" },
      {name: "Demo Video", url: "https://youtu.be/Pi4Ll_Yc38c"}
    ],
    details: {
      overview: "Built an online shopping site for the Open Software Development course, learning how to use Firebase for authentication, database, and deployment.",
      features: [
        "Online marketplace flow for listing and browsing products",
        "Firebase authentication",
        "Firebase database integration",
        "Kakao login and address API integrations",
        "Deployment workflow for a full-stack course project"
      ],
      challenges: "Connecting frontend marketplace flows with authentication, product data, and external Kakao APIs in a stable full-stack application.",
      learnings: "Built an online shopping site and learned how to use Firebase for authentication, database, and deployment."
    }
  },
  {
    id: "connecthai",
    title: "Human-Computer Interaction Project: ConnecThai",
    description: "An application that helps Thai students abroad find comfort, community, and confidence. Stay connected, even far from home.",
    tech: ["Figma", "UX/UI Design", "Human-Computer Interaction", "High-Fidelity Prototype Design"],
    year: "Fall 2025",
    role: "Mobile App Designer",
    images: [ 
      // {url: "/portfolio/images/POTG.jpeg", caption: "POTG - Online Marketplace Website Screenshot"},
    ],
    links: [
      { name: "Figma Interactive Prototype", url: "https://www.figma.com/proto/NshZkUrmc67KjeQZnb07Di/ConnecThai?node-id=0-1&t=r1amx5y1rVQQbA0K-1" },
      {name: "Demo Video", url: "https://youtu.be/RgeudMxjn9E?si=UyadfY9xdpJwgVOj"}
    ],
    details: {
      overview: "Designed a high-fidelity mobile prototype for Thai students abroad, helping them find community, local resources, practical information, and confidence while living far from home.",
      features: [
        "Community board: Posts by category: housing, visa, school, part-time jobs, buy/sell, events",
        "Thai-friendly map: Thai restaurants, stores, clinics, salons, religious/community places, reviews, bookmarks, and directions",
        "Find friends by university, region, interests, language exchange goals",
        "Group chats by event, such as Ewha Thai and Hongdae hangout groups",
      ],
      challenges: "Designing a complex community platform with varied features that support different user needs.",
      learnings: "This concept could be expanded into a standalone platform for international students from diverse national backgrounds."
    }
  },
  {
    id: "luckyrookie",
    title: "LuckyRookie - Fortune-telling, Lucky Diary, and Breathing Exercise Application",
    description: "Mobile good-luck charm app inspired by Lucky Girl Syndrome, helping users reduce anxiety and build confidence through daily fortune rituals.",
    tech: ["Figma", "UX/UI Design", "React Native", "Expo Go", "HTML", "CSS", "JavaScript", "Public APIs", "Spotify API"],
    year: "Fall 2025",
    role: "Mobile App Designer",
    images: [ 
      // {url: "/portfolio/images/POTG.jpeg", caption: "POTG - Online Marketplace Website Screenshot"},
    ],
    links: [
      {name: "Demo Video", url: "https://youtu.be/3XDQiA77IHQ"}
    ],
    details: {
      overview: "LuckyRookie is a mobile app designed as a digital good-luck charm (Omamori) inspired by Lucky Girl Syndrome. The app helps users reduce anxiety, build confidence, and navigate daily life with positivity through fortune-based features. It supports multicultural fortune systems, combining Eastern and Western beliefs, and focuses on emotional comfort rather than blind reliance on fate.",
      features: [
        "Boost self-confidence and emotional stability",
        "Reduce daily anxiety through small, positive rituals",
        "Improve accessibility to comforting fortune content anytime, anywhere",
        "Omamori Home: Daily, weekly, and monthly fortunes, birthdate input with automatic Zodiac calculation, and public Horoscope API integration",
        "Fortune Cookie (expo-av): Interactive fortune-cookie experience with sound effects, Random motivational messages and quotes via API",
        "Lucky Color Chart (2025): Recommended lucky colors by day of the week",
        "My Lucky Diary: Records happy moments, favorite songs, and breathing exercises with react-native-calendars",
        "Photo upload via camera or gallery (expo-image-picker)",
        "Spotify API integration to log favorite music",
        "Clover collection as a visual reward system (@react-native-async-storage/async-storage)",
        "My Lucky Time: Calculates lucky time slots based on birthdate and birth weekday",
        "Breathing Exercise Mode: Guided breathing with animation"
      ],
      challenges: "Managing API key restrictions and multiple feature flows in a single app while maintaining a smooth user experience.",
      learnings: "Developed skills in mobile app design and development using React Native, integrating various APIs, and creating user-centric features for emotional well-being."
    }
  },
  {
    id: "tsak-website",
    title: "Thai Student Association in Korea (TSAK) Website",
    description: "Official Thai Student Association website funded by the Royal Thai Embassy in Seoul, serving as a production hub for Thai students across Korea.",
    tech: ["Next.js", "Django REST Framework", "REST API Documentation", "UX/UI Design"],
    year: "Fall 2025 - Spring 2026",
    role: "Project Manager & Full-stack Developer",
    images: [],
    links: [
      { name: "Visit Website", url: "https://thaistudentsinkr.org/" }
    ],
    details: {
      overview: "Led development of the official Thai Student Association in the Republic of Korea website, a project funded by the Royal Thai Embassy in Seoul.",
      features: [
        "Managed end-to-end project planning and stakeholder coordination",
        "Translated requirements into technical specifications and REST API documentation",
        "Implemented English and Thai language support, event information, and student resources",
        "Built sections for alumni experiences and sponsor information",
        "Successfully deployed and maintained the production website in Q1 2026"
      ],
      challenges: "Coordinating organization needs, embassy-funded project expectations, and production website delivery for a real student community.",
      learnings: "Gained hands-on experience in project management, requirements translation, API documentation, full-stack delivery, deployment, and long-term maintenance."
    }
  },
  {
    id: "okcheon-ok",
    title: "Kakao Tech for Impact: Okcheon-OK",
    description: "Personalized policy curation and local settlement platform for Okcheon return-to-farm and rural migration residents, built through Kakao Tech for Impact.",
    tech: ["Claude API", "Kakao Login", "Kakao Map", "Supabase", "Railway", "Netlify", "Policy Matching", "Full-stack Development", "Social Impact"],
    year: "2026",
    role: "Full-Stack Developer & Service Planner",
    images: [],
    links: [
      { name: "Kakao Project Detail Page", url: "https://kakao-impact-foundation.github.io/campus_2026_spring/projects/7/" }
    ],
    details: {
      overview: "Participated in Kakao Tech for Impact, a social venture software development program supported by Kakao and mentored by Kakao developers, in collaboration with Okcheon Newspaper. Through field interviews with Okcheon return-to-farm residents, local activists, and public officials, our team identified that newcomers face fragmented, provider-centered policy information and high fatigue when trying to find support they are eligible for.",
      features: [
        "Built a personalized policy diagnosis flow that matches users with eligible Okcheon support policies after Kakao login and five onboarding questions",
        "Implemented a two-stage filtering system for actual application eligibility and policy recommendation",
        "Used Claude API to parse raw policy announcements into structured data for easier matching and maintenance",
        "Combined public APIs, manual local policy inputs, and an Okcheon-specific policy database including 13 local policies",
        "Designed policy checklists and deadline reminder concepts to help users move from information discovery to real applications",
        "Created a Kakao Map-based local encyclopedia for essential places such as agricultural supply stores, subsidy partner shops, and public offices",
        "Planned a neighborhood settlement map to archive local word-of-mouth information, trusted contacts, and community groups"
      ],
      challenges: "The most challenging part was changing the core MVP after field interviews showed that our initial subsidy-use map was less useful because of policy changes. We refocused the product around resident word-of-mouth information and senior-friendly settlement support, then simplified frontend data flows and UI structure to keep the experience clear for 50s-60s users.",
      learnings: "Learned that solving a social-impact problem starts with field research, not just desk research. The project strengthened my ability to translate real user pain points into practical AI-assisted policy matching, senior-friendly UI, full-stack deployment, and stakeholder-driven product decisions."
    }
  },
  {
    id: "website-fingerprinting",
    title: "ML-Based Website Fingerprinting",
    description: "A machine learning coursework study on how dataset artifacts and evaluation design affect website traffic classification results.",
    tech: ["Python", "LightGBM"],
    year: "2026",
    role: "ML Model Development & Performance Optimization",
    links: [
      { name: "GitHub Repository", url: "https://github.com/leesol4/ML-team05-project" }
    ],
    details: {
      overview: "In this 2026 machine learning coursework project, our team evaluated how reliably website traffic could be classified on a controlled Tor benchmark, especially when test URLs had not been seen during training. I contributed to model development, performance optimization, error analysis, and evaluation. The main dataset contained 29,000 traces: 19,000 monitored traces from 95 websites and 10,000 unmonitored traces. S0 measured repeat visits to URLs seen in training; S1 measured visits to unseen URLs. Closed95 covered the monitored sites only, while Open96 added an unmonitored class.",
      featuresHeading: "Benchmark Results",
      features: [
        "Main project, unseen URLs (S1 Closed95): accuracy rose from 68.63% to 70.11% (+1.48 percentage points), and macro-F1 rose from 65.76% to 67.45% (+1.69 points), compared with the previous main-project model.",
        "Main project, revisited URLs (S0 Closed95): accuracy rose from 94.70% to 94.74% (+0.04 points) against the same comparison model.",
        "Main project, open world (S1 Open96): the site-level true positive rate rose from 57.13% to 57.74% (+0.61 points). The final model reported a 2.60% false positive rate.",
        "Extra credit, separate privacy-defense benchmark: compared with its own baseline, closed-set accuracy rose from 13.35% to 21.92%, open-world site identification from 4.35% to 12.16%, and binary monitored-traffic F1 from 57.63% to 66.91%.",
        "The team reported that retraining reproduced the published metrics within 0.14 percentage points for the main project and 0.84 points for the extra-credit benchmark."
      ],
      challenges: "The final closed-set accuracy was 94.74% on revisited URLs but only 70.11% on unseen URLs, a gap of 24.63 percentage points. I analyzed errors and checked whether collection artifacts such as overall traffic volume could influence the results. In the open-world setting, accuracy alone would hide the distinction between correctly identifying monitored traffic and falsely labeling unmonitored traffic.",
      learnings: "The results are specific to the course datasets, monitored site list, and test splits. They do not establish performance on live Tor traffic or on other datasets. The extra-credit results use a different benchmark and baseline, so they should not be compared directly with the main-project scores. The retraining checks measure consistency on these benchmarks, not generalization beyond them."
    }
  },
  {
    id: "network-intrusion-detection",
    title: "ML-Based Network Intrusion Detection",
    description: "Built and evaluated a defensive network intrusion detection classifier for a network security course.",
    tech: ["Python", "XGBoost"],
    year: "2026",
    role: "Data Preprocessing & ML Development",
    details: {
      overview: "Built and evaluated a defensive network intrusion detection classifier for a network security course.",
      features: [
        "Processed packet traffic into more than 2.2 million network flows.",
        "Engineered statistical flow features and built a balanced training dataset.",
        "Analyzed feature importance and identified dataset-source bias that could distort classification."
      ]
    }
  },
  {
    id: "tiny-imagenet",
    title: "Tiny-ImageNet-200 Image Classification",
    description: "Trained a compact image classifier for Tiny-ImageNet-200 in an artificial intelligence course.",
    tech: ["PyTorch", "Knowledge Distillation"],
    year: "2026",
    role: "Deep Learning Model Development & Training",
    details: {
      overview: "Trained a compact image classifier for Tiny-ImageNet-200 in an artificial intelligence course.",
      features: [
        "Built a ConvNeXtV2-style model with fewer than five million parameters.",
        "Used knowledge distillation and checkpoint weight averaging.",
        "Ranked in the top 10% of the class for classification accuracy while meeting the model size limit."
      ]
    }
  },
  {
    id: "seasonal-living-guide",
    title: "Seasonal Living Guide",
    description: "Led a five-member team building a database-driven app for historical temperature analysis and seasonal reference information.",
    tech: ["PHP", "MariaDB", "SQL"],
    year: "2026",
    role: "Project Lead & Database Developer",
    details: {
      overview: "Led a five-member team building a database-driven app for historical temperature analysis and seasonal reference information.",
      features: [
        "Designed a six-table relational database with 5,480 daily NASA POWER temperature records from five Korean locations.",
        "Coordinated analytical SQL features including OLAP roll-up and drill-down, ranking, and moving averages.",
        "Designed relational constraints and supported prepared statements and transaction-based CRUD."
      ]
    }
  },
  {
    id: "puni-the-florist",
    title: "Puni the Florist",
    description: "Indie game on Steam where I contributed as a Korean localizer, translating from Thai and English sources for this cozy florist simulation game.",
    tech: ["Localization", "Korean Language", "Translation"],
    year: "2025",
    role: "Korean Localizer",
    github: "",
    demo: "https://store.steampowered.com/app/3396290/Puni_the_Florist/",
    images: [],
    links: [
      { name: "Steam Page", url: "https://store.steampowered.com/app/3396290/Puni_the_Florist/" }
    ],
    details: {
      overview: "Puni the Florist is a cozy indie simulation game available on Steam. Contributed as a Korean localizer, working from Thai and English source materials to bring the game to Korean-speaking players.",
      features: [
        "Korean language localization",
        "Game text and UI translation",
        "Cross-reference of Thai and English sources",
        "Cultural adaptation for Korean audience",
        "Linguistic QA and in-game testing"
      ],
      challenges: "Reconciling nuances between Thai and English source texts to produce natural, consistent Korean that preserves the game's cozy, warm tone.",
      learnings: "Gained experience in professional game localization, working across multiple source languages and adapting creative content for a Korean-speaking audience."
    }
  }
];

export const workExperience = [
  {
    title: "Web Developer",
    company: "Embassy of Brazil in Bangkok",
    period: "2024 - Present",
    tech: ["JavaScript", "Python", "HTML", "CSS"]
  }
];

export const languageTests = [
  { name: "Thai", level: "Native" },
  { name: "English", level: "Professional" },
  { name: "Korean", level: "Professional", credential: "TOPIK Level 6" },
  { name: "Spanish", level: "Beginner" },
  { name: "Portuguese", level: "Beginner", credential: "A1" }
];

export const skills = {
  languages: ["Python", "JavaScript", "Java", "SQL", "PHP", "C", "R"],
  frameworks: ["React", "Next.js", "React Native", "Django", "FastAPI", "Flask", "Node.js"],
  databases: ["MySQL", "MariaDB", "SQLite", "Firebase"],
  ai: ["PyTorch", "scikit-learn", "XGBoost", "LightGBM", "Power BI", "Excel"],
  tools: ["AWS", "Naver Cloud Platform", "Docker", "Git/GitHub", "Linux", "Jira"],
  design: ["Figma", "Visual Paradigm"]
};

export const experiences = [
  {
    title: "Freelance Game Localization & QA Tester",
    organization: "Bobgate",
    period: "Summer 2026 - Present",
    category: "language-related",
    sortOrder: 1,
    summary: "Localize Korean MMORPG dialogue, UI, and narrative into Thai, conduct linguistic QA and in-game testing, and report localization and gameplay issues in Jira."
  },
  {
    title: "Thai-Korean Interpreter",
    organization: "Freelance",
    period: "2024 - Present",
    category: "language-related",
    sortOrder: 3,
    summary: "Provided on-site Thai-Korean interpretation at the Thai Festival in Seoul for three consecutive years (2024-2026).",
    to: "/activity/thai-festival"
  },
  {
    title: "Founding Member & Head of IT Department",
    organization: "Thai Student Association in the Republic of Korea (TSAK)",
    period: "Fall 2024 - Spring 2026",
    category: "computer-science",
    sortOrder: 5,
    summary: "Led IT operations and the embassy-funded official website across TSAK's first two generations. Helped organize events, secure sponsorships, and represent Thai students in discussions with the Royal Thai Embassy.",
    to: "/activity/tsak"
  },
  {
    title: "Machine Learning Division Member",
    organization: "Ewha Computer Club (ECC)",
    period: "Spring 2025 - Spring 2026",
    category: "computer-science",
    sortOrder: 7,
    summary: "Studied machine learning concepts through club activities and contributed to collaborative technical projects.",
    to: "/activity/ecc"
  },
  {
    title: "Kakao Tech for Impact Campus Participant",
    organization: "Kakao Impact",
    period: "2026",
    category: "computer-science",
    sortOrder: 6,
    summary: "Built social-impact software with Kakao developer mentorship, applying AI-assisted policy matching and full-stack product development.",
    to: "/project/okcheon-ok"
  },
  {
    title: "Board Member",
    organization: "Ewha Thai Student Association (ETSA)",
    period: "Spring 2024 - Fall 2026",
    category: "language-related",
    sortOrder: 4,
    summary: "Supported Thai students at Ewha through community building, cross-cultural communication, and student activities.",
    to: "/activity/etsa"
  }
];

export const awards = [
  {
    title: "Honorable Mention Award, 2026 Spring Ewha CSE Capstone Project",
    organization: "Department of Computer Science and Engineering, Ewha Womans University",
    date: "2026",
    to: "/project/capstone-project"
  },
  {
    title: "Certificate of Completion, LOTTE CHECK iN SEOUL Global Supporters",
    organization: "LOTTE Card",
    date: "2026",
    to: "/activity/lotte-card"
  },
  {
    title: "Grand Prize Team, JIN Ramen Student Supporter JIN&JINY 17th Generation",
    organization: "OTTOGI",
    date: "2025",
    to: "/activity/jin-jiny"
  },
  {
    title: "Certificate of Completion, Kakao Tech for Impact Campus",
    organization: "Kakao Impact",
    date: "2025",
    to: "/project/okcheon-ok"
  },
  {
    title: "Social Case Competition 2025: Semi-Final Round",
    organization: "AIESEC in Thailand",
    date: "2025",
    to: "/activity/aiesec"
  }
];

export const extracurriculars = [
  {
    id: "tsak",
    experienceOnly: true,
    category: "Student Associations",
    startYear: 2024,
    endYear: 2026,
    title: "Thai Student Association in Korea (TSAK)",
    role: "Founding Member & Head of IT Department",
    period: "Fall 2024 - Spring 2026",
    description: "Leading IT initiatives and digital presence for the Thai student community in Korea.",
    highlights: ["IT infrastructure", "Digital strategy", "Community engagement"],
    details: {
      overview: "As Head of IT Department at TSAK, responsible for overseeing all technology-related initiatives and maintaining digital platforms for the Thai student community across Korea.",
      responsibilities: [
        "Managing official websites and social media",
        "Developing digital tools for community engagement",
        "Coordinating IT support for events",
        "Leading technical team members"
      ],
      achievements: [
        "Improved digital presence and engagement",
        "Streamlined communication channels",
        "Supported major community events"
      ],
      impact: "Enhanced connectivity among Thai students in Korea through improved digital platforms and communication tools."
    },
    links: [
      { name: "Visit Website", url: "https://thaistudentsinkr.org/" }
    ],
    images: []
  },
  {
    id: "etsa",
    experienceOnly: true,
    category: "Student Associations",
    startYear: 2024,
    endYear: 2026,
    title: "Ewha Thai Student Association (ETSA)",
    role: "Board Member",
    period: "Spring 2024 - Fall 2026",
    description: "Contributing to the Thai student community at Ewha Womans University.",
    highlights: ["Event organization", "Community building", "Cultural exchange"],
    details: {
      overview: "Active board member supporting Thai students at Ewha Womans University, fostering community bonds and cultural exchange.",
      responsibilities: [
        "Organizing community events",
        "Supporting new Thai students",
        "Promoting cultural exchange activities",
        "Collaborating with university organizations"
      ],
      achievements: [
        "Successful community events",
        "Strong student support network",
        "Cross-cultural collaborations"
      ],
      impact: "Built a supportive community for Thai students at Ewha, helping with adaptation and cultural integration."
    },
    links: [
      { name: "Ewha iNews Article", url: "https://inews.ewha.ac.kr/news/articleView.html?idxno=75302" }
    ],
    images: []
  },
  {
    id: "early-altubitu",
    category: "Tech & ML",
    startYear: 2024,
    endYear: 2024,
    title: "Early-Altubitu",
    role: "Member",
    period: "Fall 2024",
    description: "Algorithms and Coding Test Preparation Club.",
    highlights: ["Algorithm practice", "Coding tests", "Problem-solving"],
    details: {
      overview: "Participated in Early-Altubitu club focused on algorithm study and coding test preparation for technical interviews.",
      responsibilities: [
        "Weekly algorithm problem solving",
        "Participating in mock coding tests",
        "Peer code reviews",
        "Study group discussions"
      ],
      achievements: [
        "Improved algorithm skills",
        "Completed coding challenges",
        "Enhanced problem-solving abilities"
      ],
      impact: "Built strong foundation in algorithms and data structures for technical career preparation."
    },
    images: []
  },
  {
    id: "jin-jiny",
    category: "Brand Programs",
    startYear: 2025,
    endYear: 2025,
    title: "OTTOGI JIN Ramen Student Supporter",
    role: "JIN&JINY 17th - Grand Prize Team",
    period: "Summer 2025",
    description: "Selected as the Grand Prize Team in OTTOGI JIN Ramen's student supporter program.",
    highlights: ["Brand ambassador", "Marketing", "Competition winner"],
    details: {
      overview: "Selected as the Grand Prize Team of the 17th generation JIN&JINY program, OTTOGI's student supporter initiative.",
      responsibilities: [
        "Brand promotion activities",
        "Creative content creation",
        "Social media marketing",
        "Event participation"
      ],
      achievements: [
        "Selected as the Grand Prize Team",
        "Successful brand campaigns",
        "Creative marketing contributions"
      ],
      impact: "Gained marketing experience while representing a major Korean food brand."
    },
    links: [
      { name: "Instagram: isfj_jinjjalover", url: "https://instagram.com/isfj_jinjjalover" },
      { name: "TikTok: isfj_jinjjalover", url: "https://www.tiktok.com/@isfjin_jjalover?_t=ZS-8xqUDmkaLiC&_r=1" }
    ], 
     
    images: [ 
      {url: "/portfolio/images/JIN_Ramens_Algorithm.jpg", caption: "Ramen Algorithm"},
    ],
  },
  {
    id: "aiesec",
    category: "Competitions",
    startYear: 2025,
    endYear: 2025,
    title: "Social Case Competition 2025",
    role: "Semi-Finalist",
    period: "2025",
    description: "Reached the semi-final round in AIESEC Thailand's social impact competition.",
    highlights: ["Semi-final", "Social impact", "Case competition"],
    details: {
      overview: "Participated in AIESEC Thailand's Social Case Competition 2025, advancing to the semi-final round with innovative social impact solutions.",
      responsibilities: [
        "Developing social impact solutions",
        "Case analysis and presentation",
        "Team collaboration",
        "Research and strategy"
      ],
      achievements: [
        "Advanced to the semi-final round",
        "Developed viable social solutions",
        "Cross-functional teamwork"
      ],
      impact: "Contributed to social impact initiatives while developing business and analytical skills."
    },
    images: []
  },
  {
    id: "lotte-card",
    category: "Brand Programs",
    startYear: 2026,
    endYear: 2026,
    title: "LOTTE CARD CHECK iN SEOUL Global Supporter",
    role: "Global Supporter & Content Creator",
    period: "2026",
    description: "Worked as a global supporter and content creator for LOTTE Card, creating promotional content for international audiences in Seoul.",
    highlights: ["Content creation", "Global supporter", "Promotional marketing"],
    details: {
      overview: "Participated as a LOTTE CARD CHECK iN SEOUL Global Supporter, creating promotional content that introduces LOTTE Card services and Seoul-based experiences to a global audience.",
      responsibilities: [
        "Created promotional content for LOTTE Card campaigns",
        "Communicated product and lifestyle information for international audiences",
        "Planned content ideas around Seoul experiences and student life",
        "Supported brand awareness through social media-friendly storytelling"
      ],
      achievements: [
        "Completed global supporter activities",
        "Produced promotional content for a major Korean financial brand",
        "Strengthened digital content planning and brand communication skills"
      ],
      impact: "Gained hands-on experience in content marketing, global audience communication, and brand promotion in Korea."
    },
    images: []
  },
  {
    id: "ecc",
    experienceOnly: true,
    category: "Tech & ML",
    startYear: 2025,
    endYear: 2026,
    title: "Ewha Computer Club (ECC)",
    role: "ML Division Member",
    period: "Spring 2025 - Spring 2026",
    description: "Machine Learning Division and Summer Project participation.",
    highlights: ["Machine Learning", "Summer project", "Technical skills"],
    details: {
      overview: "Member of the Machine Learning Division at Ewha Computer Club, engaging in hands-on ML projects and collaborative learning.",
      responsibilities: [
        "Participating in ML study sessions",
        "Contributing to summer project",
        "Collaborating with team members",
        "Exploring cutting-edge ML technologies"
      ],
      achievements: [
        "Completed summer ML project",
        "Gained practical ML experience",
        "Built network with CS peers"
      ],
      impact: "Developed practical machine learning skills and contributed to club's technical community."
    },
    images: []
  },
  {
    id: "thai-festival",
    category: "Volunteering",
    startYear: 2024,
    endYear: 2024,
    title: "Thai Festival in Seoul 2024",
    role: "Volunteer",
    period: "2024",
    description: "Volunteer at Thai Festival organized by the Royal Thai Embassy, Seoul.",
    highlights: ["Cultural event", "Royal Thai Embassy", "Volunteer"],
    details: {
      overview: "Volunteered at the annual Thai Festival in Seoul, organized by the Royal Thai Embassy, supporting cultural exchange activities.",
      responsibilities: [
        "Event support and coordination",
        "Visitor assistance",
        "Cultural activity facilitation",
        "Logistics support"
      ],
      achievements: [
        "Certificate of Participation",
        "Successful event contribution",
        "Cultural ambassador role"
      ],
      impact: "Promoted Thai culture in Korea and supported community engagement between Thai and Korean communities."
    },
    images: []
  }
];
