export const portfolioData = {
  personal: {
    name: "Shivansh Chaurasiya",
    role: "Software Engineer",
    tagline: "Building reliable products from the API layer up.",
    email: "shivanshchaurasiya2004@gmail.com",
    phone: "+91-9795449504",
    linkedin: "https://linkedin.com/in/shivansh-chaurasiya-3ab6422a0",
    github: "https://github.com/shivanshc21",
    intro: "Software Engineer with full-stack exposure and production experience in C++, Python, JavaScript, and Go. I enjoy turning complex requirements into well-designed APIs, thoughtful data models, and dependable user experiences.",
    location: "Jabalpur, Madhya Pradesh · Open to onsite and remote opportunities"
  },

  about: {
    description: "I work across the stack, from PostgreSQL schema design and optimized SQL to React interfaces and production debugging. My recent work includes fixing functional bugs and security vulnerabilities in Go services, building asynchronous document intelligence workflows, and designing event-driven systems that keep critical user flows responsive.",
    highlights: [
      "Production experience shipping fixes in Go backend services",
      "Full-stack development with React, FastAPI, Express, and Node.js",
      "Strong DSA foundation: LeetCode Knight and CodeForces Specialist",
      "Interested in reliable APIs, data systems, and developer tooling"
    ]
  },

  skills: {
    languages: ["C++", "Python", "Go", "SQL", "HTML", "CSS", "JavaScript", "TypeScript"],
    frameworks: ["React.js", "Express.js", "Node.js", "FastAPI"],
    databases: ["PostgreSQL", "MySQL", "MongoDB", "Redis", "pgvector"],
    tools: ["Claude Code", "Git", "GitHub", "GitHub Copilot", "Postman", "Celery"],
    services: ["Cloudinary", "Docker", "ImageKit", "Clerk", "Inngest", "Nodemailer"],
    core: ["Data Structures and Algorithms", "REST APIs", "Relational Database Design", "Event-Driven Systems"],
    coursework: ["DBMS", "Operating Systems", "Computer Networking", "Object-Oriented Programming"]
  },

  projects: [
    {
      title: "AgentFlow",
      subtitle: "AI Document Intelligence Platform",
      description: "A full-stack document intelligence platform that turns uploaded PDFs into searchable, structured answers through a multi-agent workflow.",
      techStack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Celery", "TypeScript", "Docker", "LangGraph"],
      features: [
        "Built a four-agent Retriever → Planner → Writer → Critic workflow",
        "Offloaded PDF ingestion to Celery and Redis workers so API requests never block",
        "Designed document, chunk, and embedding storage with vector indexing and metadata filtering",
        "Delivered a Next.js frontend with four REST endpoints and one WebSocket endpoint"
      ],
      github: undefined,
      category: "AI systems"
    },
    {
      title: "PingUp",
      subtitle: "Social Platform with Event-Driven Architecture",
      description: "A social platform designed around modular APIs, authenticated user experiences, and reliable background workflows for notifications and synchronization.",
      techStack: ["React.js", "React Router DOM", "Express.js", "Node.js", "MongoDB", "Clerk", "Inngest"],
      features: [
        "Built 19 REST APIs across auth, connections, posts, messaging, and media modules",
        "Developed a React frontend with nine pages and Clerk authentication",
        "Designed six asynchronous Inngest workflows for user sync and connection notifications",
        "Scheduled unseen-message alerts without adding work to the request path"
      ],
      github: "https://github.com/shivanshc21/PingUp",
      category: "Full stack"
    },
    {
      title: "VideoTube",
      subtitle: "Scalable Video Hosting Backend",
      description: "A video hosting backend focused on secure authentication, media workflows, and predictable cleanup of uploaded assets.",
      techStack: ["Express.js", "Node.js", "MongoDB", "JavaScript", "JWT", "bcrypt", "Cloudinary"],
      features: [
        "Secured 10+ routes with reusable dual-token JWT authentication",
        "Used bcrypt hashing and httpOnly cookies for safer session handling",
        "Built Cloudinary media handling with Multer for avatars and videos",
        "Added automatic asset cleanup when media is deleted"
      ],
      github: "https://github.com/shivanshc21/VideoTube",
      category: "Backend"
    }
  ],

  experience: [
    {
      title: "Software Engineering Intern",
      organization: "Rimo LLC.",
      period: "Nov 2026 · Remote",
      description: "Fixed 16 functional bugs and 3 security vulnerabilities in production Go backend services, using GCP Cloud Logging and Sentry to trace root causes. Owned issues end-to-end with Claude Code, shipping 14 merged pull requests through testing and code review.",
      type: "work"
    },
    {
      title: "Bachelor of Technology · Electronics and Communication Engineering",
      organization: "Indian Institute of Information Technology Jabalpur",
      period: "Aug 2023 – May 2027 · CPI 8.2",
      description: "Relevant coursework: DBMS, Operating Systems, Computer Networking, and Object-Oriented Programming.",
      type: "education"
    }
  ],

  codingProfiles: [
    {
      title: "LeetCode Knight",
      metric: "2083 max rating",
      description: "900+ problems solved",
      icon: "trophy"
    },
    {
      title: "CodeForces Specialist",
      metric: "1528 max rating",
      description: "300+ problems solved",
      icon: "code"
    }
  ],

  achievements: [
    {
      title: "Flipkart GRID 8.0",
      description: "Semi-finalist in the national-level software engineering competition.",
      icon: "medal"
    },
    {
      title: "LeetCode Biweekly Contest 184",
      description: "Rank 585 of 35,747 — top 2% globally.",
      icon: "trophy"
    },
    {
      title: "CodeForces Educational Round 192",
      description: "Rank 739 of 27,827 — top 2.7% globally.",
      icon: "award"
    }
  ],

  volunteer: [
    {
      title: "Core Member · Jagrati IIITDMJ",
      description: "Led social media outreach and community engagement to support educational initiatives for 100+ underprivileged children.",
      period: "Community leadership"
    }
  ]
};
