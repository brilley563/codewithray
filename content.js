/* ============================================================
   EDIT THIS FILE TO UPDATE YOUR WEBSITE.
   Everything the site displays lives here.
   ============================================================ */

window.CONTENT = {
  meta: {
    siteTitle: "Meshack Migiro | Blockchain, Full-Stack & Ethical Hacking",
    description:
      "Meshack Migiro is a blockchain developer, full-stack developer and ethical hacker studying Computer Science at Kisii University, Kenya.",
  },

  profile: {
    name: "Meshack Migiro",
    title: "Blockchain Developer · Full-Stack Developer · Ethical Hacker",
    tagline:
      "I work where building and breaking meet: smart contracts and decentralized apps, full-stack web products from database to interface, and security assessments done the ethical way, with permission and a report instead of a payload.",
    photo: "assets/photo-2.jpg",
    resume: "assets/Meshack-Migiro-Resume.pdf",
    cv: "assets/Meshack-Migiro-CV.pdf",
  },

  about: {
    paragraphs: [
      "I'm a Computer Science student at Kisii University, and I spend most of my time building web projects and poking at what's underneath them: how networks work, how systems fail, and how AI changes the way we build.",
      "I build decentralized systems and smart contracts, ship complete web products from database to interface, and test applications the ethical way, with permission, clear findings and fixes that actually hold.",
      "Right now I'm into Blockchain, Cybersecurity and Web Development, with a growing interest in Reverse Engineering, Networking and AI.",
    ],
    interests: [
      "Blockchain",
      "Cybersecurity",
      "Networking",
      "Web Development",
      "Reverse Engineering",
      "Artificial Intelligence",
    ],
  },

  experience: [
    {
      role: "Hackathon Competitor",
      org: "Various tech hackathons",
      period: "",
      bullets: [
        "Built and pitched working prototypes under tight deadlines.",
        "Collaborated with multidisciplinary teams on problem framing, implementation and demo.",
        "Earned awards and recognition for project work.",
      ],
    },
    {
      role: "Library Management System Contributor",
      org: "Kisii University",
      period: "",
      bullets: [
        "Contributed to the university library management system, including the Books API specification (OpenAPI 3.0.3).",
        "Worked with the team on the book, author and category catalogue modules.",
      ],
    },
  ],

  projects: [
    {
      name: "Supermarket Management System",
      status: "In progress",
      summary:
        "A point-of-sale, stock tracking and receipts system for small shops that still run on paper.",
      highlights: [
        "Records sales and generates receipts.",
        "Tracks stock levels and flags low inventory.",
        "Product and price management.",
        "Daily sales summary.",
      ],
      tech: ["Python", "Django", "PostgreSQL", "HTML", "CSS"],
      link: "",
    },
    {
      name: "Library Management System: Books API",
      status: "Course project · Kisii University",
      summary:
        "Designed and documented the Books API module: book, author and category catalogues with public reads and authenticated management.",
      highlights: [
        "Full OpenAPI 3.0.3 specification, lint-clean.",
        "JWT-protected write operations with role-based access.",
        "Consistent pagination, error envelope and validation rules.",
      ],
      tech: ["OpenAPI", "REST", "JWT"],
      link: "",
    },
  ],

  skills: [
    {
      title: "Languages",
      items: [
        { name: "Python", note: "scripts, APIs, data work" },
        { name: "Java", note: "object-oriented design, Spring services" },
        { name: "JavaScript", note: "ES6+, DOM manipulation, async programming" },
      ],
    },
    {
      title: "Frontend & Mobile",
      items: [
        { name: "Angular", note: "component-based UI in TypeScript" },
        { name: "Vue.js", note: "reactive interfaces in JavaScript" },
        { name: "HTML & CSS", note: "semantic markup, responsive styling" },
        { name: "Flutter", note: "one codebase for iOS and Android" },
        { name: "React Native", note: "cross-platform apps in JavaScript" },
      ],
    },
    {
      title: "Backend & Data",
      items: [
        { name: "Django", note: "REST APIs, ORM, auth" },
        { name: "Spring Boot", note: "REST services in Java" },
        { name: "Laravel", note: "PHP web apps and APIs" },
        { name: "Databases", note: "MySQL, PostgreSQL, MongoDB" },
        { name: "Authentication", note: "JWT, sessions, role-based access" },
      ],
    },
    {
      title: "Tools & Workflow",
      items: [
        { name: "Git / GitHub", note: "version control, collaboration, pull requests" },
        { name: "VS Code / PyCharm / IntelliJ IDEA", note: "editing and debugging" },
        { name: "Android Studio", note: "Android builds and emulators" },
        { name: "Postman", note: "API testing" },
      ],
    },
    {
      title: "Blockchain",
      items: [
        { name: "Smart Contracts", note: "Solidity, contract design and testing" },
        { name: "Ethereum / EVM", note: "networks, gas, transactions, wallets" },
        { name: "Web3 Tooling", note: "web3.js / ethers.js, Hardhat, MetaMask" },
        { name: "Cryptography", note: "hashing, keys, signatures, Merkle trees" },
        { name: "DApp Development", note: "contract + frontend integration" },
      ],
    },
    {
      title: "Ethical Hacking & Security",
      items: [
        { name: "Reconnaissance", note: "Nmap, OSINT, enumeration" },
        { name: "Web App Testing", note: "Burp Suite, OWASP Top 10, SQL injection, XSS" },
        { name: "Network Analysis", note: "Wireshark, packet inspection, TCP/IP" },
        { name: "Exploitation", note: "Metasploit, privilege escalation, CTF practice" },
        { name: "Reverse Engineering", note: "Ghidra, static and dynamic analysis" },
        { name: "Environments", note: "Kali Linux, virtual machines, lab setups" },
      ],
    },
  ],

  contact: {
    email: "hydratech254@gmail.com",
    github: "brilley563",
    linkedin: "https://www.linkedin.com/in/meshack-migiro-a81893330",
    whatsapp: "+254793911356",
  },

  inquiry: {
    heading: "Inquiry & Collaboration",
    subheading: "Have something in mind? Reach out and let's talk about it.",
    form: {
      // "mailto" opens the visitor's email app (no account needed).
      // For real delivery, create a free form at https://formspree.io
      // and use its endpoint instead, e.g.
      // endpoint: "https://formspree.io/f/xxxxxxx",
      endpoint: "mailto",
      toEmail: "hydratech254@gmail.com",
      maxChars: 1000,
    },
  },
};