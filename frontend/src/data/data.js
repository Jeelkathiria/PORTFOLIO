export const personalInfo = {
    name: "Jeel Kathiria",
    tagline: "Full-Stack Developer & AI Engineer | B.Tech IT @ KJSSE",
    heroIntro:
        "Final-year IT student specializing in full-stack development and AI engineering, with hands-on experience building REST APIs, document intelligence pipelines, RAG-based systems, and database-driven applications.",
    bio: [
        "I am a final-year B.Tech. Information Technology student at K. J. Somaiya School of Engineering, Somaiya Vidyavihar University (CGPA: 9.24/10), specializing in full-stack engineering and applied AI systems.",
        "My work spans OCR-first document intelligence pipelines with Tesseract.js and Gemini Vision, RAG-based question answering with LangChain and pgvector, high-throughput CSV onboarding engines with Redis & BullMQ, and full-stack e-commerce and POS systems.",
        "Through internships at Saturn Imports and Dhrishya Solutions—and a 3rd Rank finish at the GDG Hackathon—I enjoy designing end-to-end software with React.js, Node.js, Python, PostgreSQL, and Dockerized CI/CD."
    ],
    email: "jeelkathiriya10f@gmail.com",
    phone: "+91 7045090716",
    location: "Mumbai, Maharashtra",
    github: "https://github.com/Jeelkathiria",
    linkedin: "https://www.linkedin.com/in/jeel-kathiria-56786628a/",
    linkedinLabel: "linkedin.com/in/jeel",
    resumeLink: "/Jeel_Kathiria_2026.pdf"
};

export const skills = [
    {
        category: "Languages",
        items: [
            {
                name: "C++",
                what: "High-performance compiled language used for Data Structures, Algorithms, and memory-efficient systems programming.",
                usedIn: "DSA & Competitive Coding"
            },
            {
                name: "JavaScript",
                what: "Core web programming language powering interactive React frontends and asynchronous Node.js backends.",
                usedIn: "DocuMind, ClientSync, Saturn Imports"
            },
            {
                name: "Python",
                what: "Versatile language for AI/ML workflows, document parsing, LangChain RAG pipelines, and data transformation.",
                usedIn: "DocuMind & ClientSync"
            },
            {
                name: "SQL",
                what: "Declarative query language for relational schema design, complex joins, indexing, and transactional integrity.",
                usedIn: "PostgreSQL & MySQL Systems"
            }
        ]
    },
    {
        category: "Frontend",
        items: [
            {
                name: "React.js",
                what: "Component-based UI library for building fast, stateful single-page applications and responsive dashboards.",
                usedIn: "All Full-Stack Projects & Internships"
            },
            {
                name: "HTML5",
                what: "Semantic web markup standard providing accessible structure for modern web applications.",
                usedIn: "Web Interfaces & Email Templates"
            },
            {
                name: "CSS3",
                what: "Styling language enabling responsive layouts, 3D transforms, glassmorphism, and fluid animations.",
                usedIn: "Portfolio & Production UIs"
            },
            {
                name: "Tailwind CSS",
                what: "Utility-first CSS framework for rapid, consistent, and responsive design systems.",
                usedIn: "Saturn Imports, CampusFix AI, Portfolio"
            }
        ]
    },
    {
        category: "Backend",
        items: [
            {
                name: "Node.js",
                what: "Event-driven JavaScript runtime ideal for scalable APIs, file ingestion, and asynchronous backend services.",
                usedIn: "DocuMind, ClientSync, BillMitra, Saturn Imports"
            },
            {
                name: "Express.js",
                what: "Minimalist Node.js web framework for structuring REST routes, JWT auth middleware, and error handling.",
                usedIn: "35+ Production API Endpoints"
            },
            {
                name: "REST APIs",
                what: "Stateless HTTP resource architecture with structured validation, RBAC, pagination, and status contracts.",
                usedIn: "E-Commerce, POS & SaaS Backends"
            }
        ]
    },
    {
        category: "Databases",
        items: [
            {
                name: "PostgreSQL",
                what: "Enterprise relational database supporting ACID transactions, Prisma ORM, and vector extensions.",
                usedIn: "DocuMind, ClientSync, Saturn Imports"
            },
            {
                name: "pgvector",
                what: "PostgreSQL extension that stores and indexes high-dimensional vector embeddings for fast similarity search.",
                usedIn: "DocuMind RAG Search"
            },
            {
                name: "MongoDB",
                what: "Flexible NoSQL document database ideal for dynamic billing records, inventory schemas, and logs.",
                usedIn: "BillMitra POS (Dhrishya Solutions)"
            },
            {
                name: "MySQL",
                what: "Widely adopted relational database management system for structured transactional workloads.",
                usedIn: "Academic & Backend Applications"
            },
            {
                name: "Redis",
                what: "In-memory data store used for caching, rate limiting, and backing asynchronous background job queues.",
                usedIn: "ClientSync + BullMQ Workers"
            }
        ]
    },
    {
        category: "Tools & DevOps",
        items: [
            {
                name: "Git",
                what: "Distributed version control system for branching, rebasing, and collaborative code history tracking.",
                usedIn: "Daily Engineering Workflow"
            },
            {
                name: "GitHub",
                what: "Code hosting platform for pull requests, code reviews, issue tracking, and automated CI workflows.",
                usedIn: "Team & Open-Source Projects"
            },
            {
                name: "Docker",
                what: "Containerization platform packaging apps and PostgreSQL services for reproducible dev and CI environments.",
                usedIn: "Saturn Imports CI/CD"
            },
            {
                name: "GitHub Actions",
                what: "Automation engine for running CI/CD pipelines, Docker test databases, Prisma migrations, and build checks.",
                usedIn: "Saturn Imports Automated Builds"
            },
            {
                name: "Postman",
                what: "API development client for testing REST endpoints, auth headers, and payload contracts.",
                usedIn: "Backend API Verification"
            },
            {
                name: "Prisma",
                what: "Type-safe Node.js ORM providing schema modeling, automated migrations, and clean database queries.",
                usedIn: "Saturn Imports PostgreSQL Backend"
            },
            {
                name: "CI/CD",
                what: "Continuous Integration & Delivery practices automating testing, database migrations, and reliable deployments.",
                usedIn: "Production Release Pipelines"
            }
        ]
    },
    {
        category: "AI Technologies",
        items: [
            {
                name: "LangChain",
                what: "Orchestration framework for chaining PDF loaders, text splitters, vector retrievers, and LLM prompts.",
                usedIn: "DocuMind RAG Q&A Engine"
            },
            {
                name: "RAG",
                what: "Retrieval-Augmented Generation: grounding LLM answers in retrieved private document chunks to eliminate hallucinations.",
                usedIn: "DocuMind Document Intelligence"
            },
            {
                name: "Vector Embeddings",
                what: "Dense numerical representations of text meaning that enable mathematical similarity matching across documents.",
                usedIn: "DocuMind + pgvector"
            },
            {
                name: "Semantic Search",
                what: "Meaning-based search retrieving relevant context by intent rather than exact keyword matching.",
                usedIn: "DocuMind Knowledge Retrieval"
            },
            {
                name: "Google Gemini",
                what: "Multimodal AI model used for Vision fallback invoice extraction and automated campus issue categorization.",
                usedIn: "DocuMind & CampusFix AI"
            },
            {
                name: "OCR",
                what: "Optical Character Recognition (Tesseract.js) converting scanned PDFs and invoice images into structured machine text.",
                usedIn: "DocuMind Extraction Pipeline"
            }
        ]
    },
    {
        category: "Core Concepts",
        items: [
            {
                name: "Data Structures and Algorithms",
                what: "Foundational problem-solving toolkit (trees, graphs, DP, hashing) for writing time- and space-optimal code.",
                usedIn: "Algorithmic Optimization & Backend Logic"
            },
            {
                name: "OOP",
                what: "Object-Oriented Programming principles (encapsulation, polymorphism, inheritance) for modular maintainable code.",
                usedIn: "C++, Python & Backend Architecture"
            },
            {
                name: "DBMS",
                what: "Database Management Systems theory covering ACID transactions, concurrency control, indexing, and normalization.",
                usedIn: "PostgreSQL & MongoDB Design"
            },
            {
                name: "Operating Systems",
                what: "Core system concepts including processes, threads, scheduling, memory management, and concurrency.",
                usedIn: "Async Workers & Container Runtimes"
            },
            {
                name: "Database Design",
                what: "Schema modeling, normalization, foreign-key constraints, and query indexing for fast relational performance.",
                usedIn: "35+ Endpoint E-Commerce & SaaS Schemas"
            }
        ]
    }
];

export const achievements = [
    {
        title: "3rd Rank – GDG Hackathon",
        description: "Secured 3rd rank at the Google Developer Groups (GDG) hackathon for building CampusFix AI with Google Gemini and Firebase.",
        badge: "Hackathon Winner"
    },
    {
        title: "9.24 / 10 CGPA",
        description: "Maintaining strong academic excellence in B.Tech. Information Technology at K. J. Somaiya School of Engineering (2023–2027).",
        badge: "Academic Merit"
    },
    {
        title: "35+ Production REST APIs",
        description: "Engineered end-to-end backend workflows, Razorpay payments, POS billing, and Dockerized GitHub Actions CI/CD across two internships.",
        badge: "Production Impact"
    }
];

export const projects = [
    {
        id: 1,
        title: "DocuMind",
        subtitle: "AI-Powered Document Intelligence Platform",
        badge: "Invoice Automation with RAG",
        category: "AI Engineering / Full-Stack",
        description:
            "OCR-first invoice automation and RAG-based document question-answering platform built with Tesseract.js, Gemini Vision fallback, LangChain, and PostgreSQL pgvector.",
        image: "/InvoiceFlow.png",
        accent: "from-blue-600 via-indigo-600 to-violet-700",
        techStack: ["React", "Node.js", "Express.js", "Python", "PostgreSQL", "pgvector", "Tesseract.js", "Gemini", "LangChain", "JWT"],
        github: "https://github.com/Jeelkathiria/invoiceflow.git",
        live: "https://invoiceflow-lilac-three.vercel.app/",
        features: [
            "Built OCR-first invoice extraction with Tesseract.js and Gemini Vision fallback; added duplicate detection, vendor normalization, JWT role-based access control, and approval audit logs.",
            "Integrated RAG-based document question answering using LangChain, PDF ingestion, vector embeddings (pgvector), and semantic search."
        ]
    },
    {
        id: 2,
        title: "ClientSync",
        subtitle: "SaaS Onboarding & Data Migration Platform",
        badge: "CSV Data Migration Automation",
        category: "Data Engineering / SaaS",
        description:
            "Bulk customer-data onboarding and automated CSV migration platform featuring schema mapping, field transformation, validation rules, and asynchronous job queues.",
        image: null,
        accent: "from-violet-600 via-purple-600 to-fuchsia-600",
        techStack: ["React", "JavaScript", "Node.js", "Express.js", "Python", "PostgreSQL", "Redis", "BullMQ"],
        github: "https://github.com/Jeelkathiria",
        live: "#",
        features: [
            "Designed a platform for bulk customer-data onboarding, CSV ingestion, schema mapping, field transformation, and data-quality validation.",
            "Workflows include duplicate detection, asynchronous migration jobs, progress tracking, and downloadable error reports."
        ]
    },
    {
        id: 3,
        title: "CampusFix AI",
        subtitle: "AI-Powered Campus Issue Management",
        badge: "GDG Hackathon – 3rd Rank",
        category: "Hackathon Winner / AI",
        description:
            "Campus issue-management platform integrating AI-assisted categorization and workflow automation with Google Gemini and Firebase—winner of 3rd Rank at the GDG Hackathon.",
        image: "/CampusFix.png",
        accent: "from-emerald-500 via-teal-600 to-cyan-700",
        techStack: ["React", "Node.js", "Firebase", "Google Gemini"],
        github: "https://github.com/omar-h-Hashmi-rgb/campusfix",
        live: "https://campusfix-ten.vercel.app/",
        features: [
            "Contributed to full-stack development of a campus issue-management platform integrating AI-assisted workflows with Google Gemini and Firebase.",
            "Secured 3rd rank at the Google Developer Groups (GDG) hackathon."
        ]
    },
    {
        id: 4,
        title: "Saturn Imports Store",
        subtitle: "Full-Stack E-Commerce & Checkout Platform",
        badge: "Internship Production System",
        category: "E-Commerce / DevOps",
        description:
            "Responsive e-commerce platform with dynamic product variants, 35+ REST API endpoints, Razorpay checkout validation, and Dockerized CI/CD pipelines.",
        image: null,
        accent: "from-amber-500 via-orange-600 to-rose-600",
        techStack: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Razorpay", "Docker", "GitHub Actions"],
        github: "https://github.com/Jeelkathiria",
        live: "#",
        features: [
            "Built 35+ REST API endpoints using Node.js, Express.js, and PostgreSQL for product, order, and application workflows.",
            "Integrated Razorpay payment processing with backend validation and configured GitHub Actions CI/CD with Docker-based PostgreSQL and Prisma migrations."
        ]
    },
    {
        id: 5,
        title: "BillMitra POS",
        subtitle: "Smart Billing & Inventory Management",
        badge: "Dhrishya Solutions Internship",
        category: "Full-Stack / FinTech",
        description:
            "Smart billing, POS checkout, and inventory control system featuring barcode scanning, PDF invoice generation, OTP email verification, and low-stock alerts.",
        image: "/BillMitra.png",
        accent: "from-sky-500 via-blue-600 to-indigo-700",
        techStack: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "RBAC"],
        github: "https://github.com/Jeelkathiria",
        live: "#",
        features: [
            "Implemented REST APIs, JWT authentication, role-based access control, OTP email verification, and transaction-based inventory updates.",
            "Built POS checkout workflows with barcode scanning, PDF invoice generation, sales reports, CSV exports, and low-stock alerts."
        ]
    }
];

export const education = [
    {
        institution: "K. J. Somaiya School of Engineering, Somaiya Vidyavihar University",
        degree: "B.Tech. in Information Technology",
        duration: "Aug 2023 – May 2027",
        location: "Mumbai, India",
        score: "CGPA: 9.24/10",
        details: "Coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Database Design."
    }
];

export const experience = [
    {
        role: "Full Stack Developer Intern",
        company: "Saturn Imports",
        location: "Mumbai, India",
        duration: "Dec 2025 – Apr 2026",
        tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Prisma", "Razorpay", "Docker", "GitHub Actions"],
        points: [
            "Developed a responsive e-commerce platform using React, Vite, and Tailwind CSS, implementing reusable components and dynamic product variant workflows.",
            "Built 35+ REST API endpoints using Node.js, Express.js, and PostgreSQL for product, order, and application workflows.",
            "Integrated Razorpay payment processing with backend validation to support secure checkout and order handling.",
            "Configured GitHub Actions CI/CD with Docker-based PostgreSQL services, Prisma migrations, and automated build checks."
        ]
    },
    {
        role: "Full Stack Developer Intern",
        company: "Dhrishya Solutions",
        location: "Mumbai, India",
        duration: "Sep 2025 – Nov 2025",
        tech: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "POS Workflows"],
        points: [
            "Developed a Smart Billing and Inventory Management System using React, Node.js, Express.js, and MongoDB.",
            "Implemented REST APIs, JWT authentication, role-based access control, OTP email verification, and transaction-based inventory updates.",
            "Built POS checkout workflows with barcode scanning, PDF invoice generation, sales reports, CSV exports, and low-stock alerts."
        ]
    }
];
