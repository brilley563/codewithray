window.CONTENT = {
  meta: {
    siteTitle: "Meshack Migiro | Blockchain, Full-Stack & Cybersecurity",
    description:
      "Meshack Migiro is a blockchain developer, full-stack developer and cybersecurity specialist studying Computer Science at Kisii University, Kenya.",
  },

  profile: {
    name: "Meshack Migiro",
    title: "Blockchain Developer · Full-Stack Developer · Cybersecurity Specialist",
    tagline:
      "I build across the stack and the chain, and I like to know how things break.",
    location: "Kenya",
    institution: "Kisii University",

    // Add your photo: put the file in assets/ and write "assets/photo.jpg"
    // Leave empty ("") to show an initials badge instead.
    photo: "assets/photo.jpg",

    // Optional CV: "assets/Meshack-Migiro-CV.pdf"
    resume: "assets/Meshack-Migiro-CV.pdf",
  },

  about: {
    paragraphs: [
      "I'm a Computer Science student at Kisii University, and I spend most of my time building web projects and poking at what's underneath them: how networks work, how systems fail, and how AI changes the way we build.",
      "Right now I'm into blockchain, cybersecurity and web development, with a growing interest in reverse engineering, networking and artificial intelligence.",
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
        "Earned awards and recognition for project work.", // EDIT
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
      tech: [], // EDIT: e.g. ["JavaScript", "Node.js", "PostgreSQL"]
      link: "", // EDIT: GitHub repo or live demo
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

  skills: {
    languages: ["Python", "Java", "JavaScript"],
    frameworks: [
      "Django",
      "Spring Boot",
      "Laravel",
      "Angular",
      "Vue.js",
      "Flutter",
      "React Native",
    ],
    tools: [
      "VS Code",
      "Sublime Text",
      "Vim",
      "IntelliJ IDEA",
      "PyCharm",
      "Eclipse",
      "Android Studio",
      "Git",
      "GitHub",
    ],
    focus: ["Blockchain", "Cybersecurity", "Networking", "Reverse Engineering", "AI"],
  },

  contact: {
    email: "hydratech254@gmail.com",
    github: "brilley563",
    linkedin: "https://www.linkedin.com/in/meshack-migiro-a81893330",
    phone: "+254793911356", // EDIT: double-check this, Kenyan mobile numbers have 9 digits after +254
  },
};