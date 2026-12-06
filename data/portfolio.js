/**
 * Portfolio Configuration & Content Store — Khizar Ahmed
 * ---------------------------------------------------------------------------
 * Synced with Khizar Ahmed's updated CV.
 */

window.PORTFOLIO_DATA = {
  identity: {
    initials: "KA",
    name: "Khizar Ahmed",
    roleTitle: "Full Stack Dev · BS CS Student",
    location: "Karachi, Pakistan",
    phone: "+92-313-2242686",
    timezone: "UTC+5",
    availability: {
      active: false,
      label: "",
    },
  },

  hero: {
    eyebrow: "Khizar Ahmed · Full Stack & AI Portfolio",
    headline: "Building responsive web apps with clean code & AI craft.",
    subheadline:
      "Enthusiastic and hardworking BS Computer Science student and Frontend Developer Intern—combining responsive web engineering, PHP/Laravel & MySQL foundations, Python scripting, generative AI tools, and creative media production.",
    primaryCta: {
      label: "Launch Project Showcase",
      href: "#work",
    },
    secondaryCta: {
      label: "View Experience & CV",
      href: "#experience",
    },
    visual: {
      src: "./assets/hero-visual.jpg",
      alt: "Abstract dark studio glass and champagne titanium geometric composition",
      captionLeft: "Stack · HTML · JS · Laravel · Python",
      captionRight: "Focus · Responsive UI & AI",
    },
    metrics: [
      { value: "07", label: "Core Skill Areas" },
      { value: "04", label: "Featured Projects" },
    ],
  },

  about: {
    eyebrow: "01 / Skillset & Capabilities",
    title: "Technical skills shaped by real internships, builds & continuous learning.",
    paragraphs: [
      "I’m a CS undergraduate at Bahria University Karachi with hands-on internship experience as a Frontend Developer Intern at Nova Tech Solutions. I enjoy turning UI designs into responsive, user-friendly web applications using HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, Laravel, and MySQL.",
      "Beyond web engineering, I’m sharpening practical skills in Python development, generative AI workflows, SEO fundamentals, Git/GitHub version control, and video editing & social media poster design.",
    ],
    disciplines: [
      {
        index: "01",
        span: 2,
        icon: "code",
        title: "Full Stack Web Development",
        description:
          "Front-end web developer with foundational back-end knowledge. Experienced in HTML, CSS, JavaScript, jQuery, Bootstrap, PHP, and Laravel for creating responsive and user-friendly web applications.",
        tags: ["HTML5", "CSS3", "JavaScript", "jQuery", "Bootstrap", "PHP", "Laravel"],
      },
      {
        index: "02",
        span: 1,
        icon: "terminal",
        title: "Python Developer",
        description:
          "Intermediate understanding of Python and currently developing practical coding skills.",
        tags: ["Python", "Problem Solving", "NED Academy"],
      },
      {
        index: "03",
        span: 1,
        icon: "spark",
        title: "AI Generative Tools",
        description:
          "Proficient in leveraging AI tools to generate text, ideas, and creative solutions for various tasks.",
        tags: ["Generative AI", "Prompting", "AI Workflows"],
      },
      {
        index: "04",
        span: 1,
        icon: "database",
        title: "Database Management",
        description:
          "Proficient knowledge of SQL and MySQL, including database creation, table management, data retrieval, and CRUD operations.",
        tags: ["SQL", "MySQL", "CRUD Operations"],
      },
      {
        index: "05",
        span: 1,
        icon: "search",
        title: "Search Engine Optimization",
        description:
          "Basic understanding of SEO principles, keyword research, and website optimization techniques.",
        tags: ["SEO Principles", "Keyword Research", "Optimization"],
      },
      {
        index: "06",
        span: 1,
        icon: "git",
        title: "Version Control",
        description:
          "Working knowledge of Git, GitHub, and Git CLI commands for repository management, version tracking, branching, merging, and collaborative development.",
        tags: ["Git", "GitHub", "Git CLI", "Branching"],
      },
      {
        index: "07",
        span: 2,
        icon: "video",
        title: "Video Editing & Content Creation",
        description:
          "Editing engaging videos and designing eye-catching posters and visuals tailored for social media content and digital storytelling.",
        tags: ["Video Editing", "Poster Design", "Social Media Content", "Visual Storytelling"],
      },
    ],
    toolkit: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "jQuery",
      "Bootstrap",
      "PHP",
      "Laravel",
      "Python",
      "SQL / MySQL",
      "Git & GitHub",
      "Git CLI",
      "AI Generative Tools",
      "SEO Fundamentals",
      "Video Editing",
      "Poster Design",
    ],
  },

  work: {
    eyebrow: "02 / Projects Showcase",
    title: "Interactive builds & full-stack work.",
    subtitle:
      "Test live deployed apps directly inside the interactive previewer, open them in a new tab, or inspect the architecture and project overview.",
    categories: ["All", "Frontend", "Full Stack"],
    projects: [
      {
        id: "focus-flow",
        featured: false,
        category: "Frontend",
        year: "Live Web App",
        client: "Productivity & Task Management",
        title: "Focus Flow — Task & Productivity Dashboard",
        summary:
          "Productivity and task management web application designed to help users organize daily tasks, reduce procrastination, and improve focus.",
        image: "./assets/project-1.jpg",
        imageAlt: "Focus Flow productivity dashboard preview",
        liveUrl: "https://khizarahmed2312.github.io/Focus-Flow/dashboard.html",
        repoUrl: "https://github.com/khizarahmed2312/Focus-Flow",
        tags: ["HTML", "CSS", "JavaScript", "jQuery"],
        metrics: [
          { label: "Stack", value: "HTML · JS · jQuery" },
          { label: "Goal", value: "Beat Procrastination" },
          { label: "Hosting", value: "GitHub Pages" },
        ],
        challenge:
          "Helping users break procrastination cycles with an uncluttered, motivating daily task interface.",
        approach:
          "Engineered an interactive dashboard using HTML, CSS, JavaScript, and jQuery for snappy task organization and distraction-free daily planning.",
        outcome:
          "Deployed live on GitHub Pages with responsive controls for organizing daily priorities and maintaining focus.",
      },
      {
        id: "bright-world",
        featured: false,
        category: "Frontend",
        year: "Live E-Commerce",
        client: "Lighting & Electrical Store",
        title: "Bright World — Lighting & Electrical Storefront",
        summary:
          "Responsive e-commerce website for lighting and electrical products featuring structured product listings and a modern user interface.",
        image: "./assets/project-2.jpg",
        imageAlt: "Bright World lighting e-commerce website preview",
        liveUrl: "https://bright-world-ten.vercel.app/",
        repoUrl: "https://github.com/khizarahmed2312",
        tags: ["HTML", "CSS", "JavaScript", "jQuery"],
        metrics: [
          { label: "Stack", value: "HTML · CSS · jQuery" },
          { label: "Domain", value: "Lighting E-Commerce" },
          { label: "Hosting", value: "Vercel" },
        ],
        challenge:
          "Presenting a wide catalog of lighting and electrical hardware with clear product discovery across mobile and desktop screens.",
        approach:
          "Designed a modern, responsive storefront layout with clean category browsing, interactive jQuery UI enhancements, and crisp product cards.",
        outcome:
          "Deployed smoothly on Vercel as a fast, mobile-ready e-commerce showcase.",
      },
      {
        id: "fan-hub-plus",
        featured: false,
        category: "Full Stack",
        year: "Full Stack Website",
        client: "Multi-Fandom Platform",
        title: "Fan Hub Plus — Multi-Fandom Portal & AI Chatbot",
        summary:
          "Responsive multi-fandom platform for anime, gaming, movies, K-Pop, and manga—featuring smart search and filters, bookmarks, an admin panel, and an AI chatbot.",
        image: "./assets/project-3.jpg",
        imageAlt: "Fan Hub Plus multi-fandom portal preview",
        liveUrl: "",
        repoUrl: "https://github.com/khizarahmed2312",
        repoLabel: "GitHub Profile",
        tags: ["HTML", "CSS", "JavaScript", "Laravel", "MySQL", "AI Chatbot"],
        metrics: [
          { label: "Architecture", value: "Full Stack" },
          { label: "Features", value: "Search · Bookmarks · Admin" },
          { label: "AI Assistant", value: "Built-in Chatbot" },
        ],
        challenge:
          "Unifying diverse fandom communities (Anime, Gaming, Movies, K-Pop, Manga) into one fast, discoverable platform with personalized tracking.",
        approach:
          "Built a responsive full-stack web platform with smart search and filtering, user bookmarks, a dedicated admin panel, and an integrated AI chatbot.",
        outcome:
          "Delivered a complete multi-fandom web application demonstrating relational data management, admin workflows, and interactive AI assistance.",
      },
      {
        id: "care-plus",
        featured: false,
        category: "Full Stack",
        year: "Full Stack Project",
        client: "Web Platform",
        title: "CARE+ — Full Stack Web Application",
        summary:
          "Full-stack web application built to deliver structured, user-friendly digital care workflows with responsive interfaces and database-backed operations.",
        image: "./assets/project-4.svg",
        imageAlt: "CARE+ full stack web application preview",
        liveUrl: "",
        repoUrl: "https://github.com/khizarahmed2312/Care-",
        repoLabel: "View on GitHub",
        tags: ["Full Stack", "HTML", "CSS", "JavaScript", "Backend & DB"],
        metrics: [
          { label: "Category", value: "Full Stack" },
          { label: "Interface", value: "Responsive UI" },
          { label: "Source", value: "GitHub Repo" },
        ],
        challenge:
          "Organizing multi-step care workflows into a clean, accessible web experience backed by reliable server-side data handling.",
        approach:
          "Combined responsive front-end layouts with full-stack backend logic and structured data persistence.",
        outcome:
          "Published on GitHub as an open full-stack project showcasing end-to-end web development skills.",
      },
    ],
  },

  creativeSamples: {
    eyebrow: "03 / Creative Studio & Samples",
    title: "Posters, video edits & AI-generated content.",
    subtitle:
      "A dedicated showcase for poster designs, video editing, and AI-generated media. Click any sample to inspect posters full-size or play video edits.",
    categories: ["All", "Posters", "Video Edits", "AI Content"],
    items: [
      {
        id: "sample-poster-1",
        type: "poster",
        category: "Posters",
        badge: "Sample · Poster Design",
        title: "Tech Summit & AI Workshop — Event Poster",
        description:
          "High-contrast editorial poster designed for social media feeds and event announcements using structured grid hierarchy and metallic accents.",
        thumbnail: "./assets/samples/poster-1.svg",
        mediaUrl: "./assets/samples/poster-1.svg",
        externalUrl: "",
        tools: ["Poster Design", "Social Media", "Typography"],
      },
      {
        id: "sample-video-1",
        type: "video",
        category: "Video Edits",
        badge: "Sample · Video Edit",
        duration: "00:45 Reel",
        title: "Dynamic Motion & Brand Edit Showcase",
        description:
          "Fast-paced social reel edit featuring beat-synced cuts, color grading, smooth transitions, and clean title overlays.",
        thumbnail: "./assets/samples/video-1.svg",
        mediaUrl: "",
        externalUrl: "",
        tools: ["Video Editing", "Color Grading", "Motion Cuts"],
      },
      {
        id: "sample-ai-poster-1",
        type: "poster",
        category: "AI Content",
        badge: "Sample · AI Poster",
        title: "AI-Generated Product Campaign Poster",
        description:
          "Promotional social media campaign visual combining AI-generated concept art with clean graphic layout and brand lighting.",
        thumbnail: "./assets/samples/poster-2.svg",
        mediaUrl: "./assets/samples/poster-2.svg",
        externalUrl: "",
        tools: ["AI Generative Tools", "Poster Design", "Campaign Art"],
      },
      {
        id: "sample-ai-video-1",
        type: "video",
        category: "AI Content",
        badge: "Sample · AI Video",
        duration: "00:30 Clip",
        title: "AI-Generated & Edited Short-Form Video",
        description:
          "Short-form AI-assisted visual story combining generated scenes, rhythmic pacing, captions, and sound design.",
        thumbnail: "./assets/samples/ai-video-1.svg",
        mediaUrl: "",
        externalUrl: "",
        tools: ["AI Video", "Prompting", "Editing & Pacing"],
      },
    ],
  },

  experience: {
    eyebrow: "04 / Experience & Credentials",
    title: "Work experience, education & certifications.",
    workHistory: [
      {
        period: "Internship",
        role: "Frontend Developer Intern",
        organization: "Nova Tech Solutions",
        location: "Karachi, Pakistan",
        highlights: [
          "Built responsive web pages using HTML, CSS, JavaScript and Bootstrap",
          "Converted UI designs into clean, user-friendly interfaces",
        ],
      },
    ],
    certifications: [
      {
        badge: "Enrolled",
        title: "ACCP AI (Aptech Certified Computer Professional — AI)",
        issuer: "Aptech Education",
        detail:
          "Comprehensive program covering full-stack software development, databases, and applied artificial intelligence.",
      },
      {
        badge: "Certified",
        title: "Python Development",
        issuer: "NED Academy",
        detail:
          "Practical training in Python programming, core syntax, and problem-solving.",
      },
      {
        badge: "Certified",
        title: "AI Specializations",
        issuer: "Google, LLC",
        detail:
          "Foundational and applied AI concepts, generative workflows, and modern intelligent tools.",
      },
    ],
    education: [
      {
        period: "In Progress",
        role: "Bachelors in Computer Science (BS CS)",
        organization: "Bahria University Karachi",
        location: "Karachi, Pakistan",
        summary:
          "Currently pursuing a Bachelor’s degree in Computer Science alongside hands-on web and AI development.",
      },
      {
        period: "Intermediate",
        role: "Pre-Engineering Group",
        organization: "Board of Intermediate Education, Karachi",
        location: "Karachi, Pakistan",
        summary:
          "Completed higher secondary education with a focus on mathematics, physics, and analytical problem solving.",
      },
      {
        period: "Matriculation",
        role: "Science Group",
        organization: "Board of Secondary Education, Karachi",
        location: "Karachi, Pakistan",
        summary:
          "Completed secondary schooling in the Science stream with strong academic fundamentals.",
      },
    ],
    availabilityNote: {
      title: "Collaboration & Goals",
      bullets: [
        "Open to Frontend, Full Stack, and Junior Developer roles or internships",
        "Combining CS fundamentals from Bahria University with hands-on agency internship experience",
        "Available for responsive web builds, Laravel/MySQL backends, and creative content projects",
      ],
    },
  },

  contact: {
    eyebrow: "05 / Connect",
    headline: "Looking for a driven developer or intern? Let’s connect.",
    subtext:
      "I’m ready to contribute to real-world web and AI projects, collaborate with engineering teams, and keep learning fast. Reach out anytime.",
    email: "khizar4a@gmail.com",
    formEndpoint: "https://formsubmit.co/ajax/khizar4a@gmail.com",
    phone: "+92-313-2242686",
    location: "Karachi, Pakistan",
    socials: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/khizar-ahmed-9530b33a4",
        icon: "linkedin",
      },
      {
        label: "GitHub",
        href: "https://github.com/khizarahmed2312",
        icon: "github",
      },
      {
        label: "Email Me",
        href: "mailto:khizar4a@gmail.com",
        icon: "mail",
      },
      {
        label: "Call / WhatsApp",
        href: "tel:+923132242686",
        icon: "phone",
      },
    ],
  },

  footer: {
    note: "Khizar Ahmed · Built for Vercel",
  },
};
