/**
 * Portfolio Content Configuration — Atharva Urkude
 */
window.PORTFOLIO_DATA = {
  brand: {
    monogram: "AU",
    name: "Atharva Urkude",
    role: "UI/UX DESIGNER · FREELANCER",
    year: "2026",
    availability: "OPEN FOR FREELANCE & DESIGN ROLES",
    email: "atharvaurkude445@gmail.com",
    phoneLabel: "Freelance & Availability",
    phoneValue: "AVAILABLE FOR PROJECTS — LET'S DISCUSS",
    socials: [
      { label: "Dribbble", href: "https://dribbble.com", icon: "dribbble" },
      { label: "Behance", href: "https://www.behance.net", icon: "behance" },
      { label: "LinkedIn", href: "https://www.linkedin.com", icon: "linkedin" },
      { label: "Instagram", href: "https://www.instagram.com", icon: "instagram" }
    ]
  },

  hero: {
    frames: [
      { src: "assets/hero-eye.jpg", alt: "Close-up intense editorial portrait frame", className: "hero-frame--eye" },
      { src: "assets/hero-studio.jpg", alt: "Atharva Urkude in minimalist studio", className: "hero-frame--studio" },
      { src: "assets/hero-closeup.jpg", alt: "Atharva Urkude warm tonal portrait", className: "hero-frame--closeup" }
    ]
  },

  about: {
    statement:
      "I'm Atharva Urkude, a UI/UX designer and freelancer crafting clear digital products, brand systems, and interactive web experiences. Strongest in visual & product design—with practical React, Java, and Spring Boot familiarity to ship smoothly with engineers.",
    freelanceNote:
      "Currently taking on select freelance projects (including Distinguished by Devayani and ongoing work on Délisse Tiramisu). Have a project in mind? Let's discuss it.",
    stats: [
      { target: 3, suffix: "+", label: "YEARS DESIGNING" },
      { target: 10, suffix: "+", label: "REAL PROJECTS" },
      { target: 2, suffix: "", label: "ACTIVE CLIENT BUILDS" },
      { target: 15, suffix: "+", label: "PROTOTYPES & SYSTEMS" }
    ]
  },

  works: [
    /* ======================== 01–04 INITIAL VIEW ======================== */
    {
      id: "growup-fintech",
      featured: true,
      indexLabel: "01",
      title: "Growup — Fintech Payment App",
      displayTitle: "GROWUP FINTECH",
      category: "FINTECH · WORKING PROTOTYPE",
      status: "COMPLETED",
      client: "GROWUP PAYMENT APP",
      year: "2026",
      role: "PRODUCT DESIGN & PROTOTYPING",
      coverImage: "assets/projects/erp-cover.jpg",
      interactivePrototype: "growup-prototype.html",
      figmaUrl: "https://www.figma.com/make/Q7qxcWngavzImeg6vXmXGP/Fintech-Payment-App-Design?t=vvBOS0sQRqgeb10o-1",
      summary:
        "Working 3-step fintech goal allocation prototype with live balance recalculation, virtual Visa card controls, and clear confirmation states.",
      palette: [
        { hex: "#8BE056", role: "PRIMARY LIME" },
        { hex: "#0B1410", role: "DARK PANEL" },
        { hex: "#0A7A4F", role: "EMERALD CARD" },
        { hex: "#A6EA78", role: "CTA ACCENT" }
      ],
      typography: {
        display: "Inter Bold (700) · -0.03em",
        body: "Inter Medium · Tabular Numerals",
        sample: "Make room for your goals. $32,000.00",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["3-Step Stepper", "Live Balance Preview", "Virtual Visa Card", "Goal Vault Selector"],
      gridSpec: "12-Col Desktop · 8px Spacing Grid · WCAG AA",
      caseStudy: {
        problem: "Users hesitate to allocate savings when post-transfer balances are hidden behind extra steps.",
        overview:
          "Designed a transparent 3-step flow (01 Allocation details -> 02 Review -> 03 Done) with instant balance feedback and preset amounts.",
        metrics: [
          { value: "3 STEPS", label: "ALLOCATION FLOW" },
          { value: "LIVE", label: "WORKING PROTOTYPE" },
          { value: "$0 FEE", label: "TRANSPARENT UX" }
        ]
      }
    },
    {
      id: "delisse-tiramisu",
      featured: true,
      indexLabel: "02",
      title: "Délisse Tiramisu",
      displayTitle: "DÉLISSE TIRAMISU",
      category: "FREELANCE · BRAND & PACKAGING",
      status: "WORK IN PROGRESS",
      client: "DÉLISSE ARTISAN DESSERTS",
      year: "2026 · IN PROGRESS",
      role: "LOGO, PACKAGING & CAMPAIGN DESIGN",
      coverImage: "assets/projects/delisse-poster.jpg",
      figmaUrl: "https://www.figma.com/design/8PWsM9DcP5r97WogmdRT3z/delisse-logo?node-id=6-362&t=fQCfxcjzC8IP5QqO-1",
      galleryImages: [
        { src: "assets/projects/delisse-poster.jpg", caption: "Classic Tiramisu Launch Poster & Crest" },
        { src: "assets/projects/delisse-tin.jpg", caption: "Italian Villa Keepsake Tin & Gingham Lid" },
        { src: "assets/projects/delisse-pack.jpg", caption: "Retail Portion Cup Lineup" },
        { src: "assets/projects/delisse-promo.jpg", caption: "Weekend Campaign Poster" },
        { src: "assets/projects/delisse-1.webp", caption: "Studio Product Photography" },
        { src: "assets/projects/delisse-2.webp", caption: "Packaging Visual Mockup" }
      ],
      summary:
        "Ongoing freelance brand identity, Italian villa crest, keepsake tin & cup packaging, and campaign posters for Délisse Tiramisu.",
      palette: [
        { hex: "#9E1B1E", role: "GINGHAM CRIMSON" },
        { hex: "#FFF8EC", role: "MASCARPONE CREAM" },
        { hex: "#B88B3A", role: "HERITAGE GOLD" },
        { hex: "#2C1810", role: "ESPRESSO BROWN" }
      ],
      typography: {
        display: "Classical Editorial Serif · Crest",
        body: "Humanist Sans + Script Accent",
        sample: "DÉLISSE TIRAMISU — Un Capolavoro Italiano",
        fontFamily: "Georgia, serif"
      },
      uiElements: ["Circular Brand Seal", "'D' Crest Shield", "Gingham Tin Die-Line", "Portion Cup Label"],
      gridSpec: "Print 300 DPI Die-Lines + Social Poster Grid",
      caseStudy: {
        problem: "Create an authentic Italian dessert identity that scales from luxury metal tins to compact portion cups.",
        overview:
          "Active work-in-progress freelance engagement covering logo crest, packaging labels, product shoots, and ongoing café launch graphics.",
        metrics: [
          { value: "ACTIVE", label: "WORK IN PROGRESS" },
          { value: "7+", label: "REAL ASSETS" },
          { value: "FREELANCE", label: "CLIENT WORK" }
        ]
      }
    },
    {
      id: "distinguished-devayani",
      featured: true,
      indexLabel: "03",
      title: "Distinguished by Devayani",
      displayTitle: "DISTINGUISHED BY DEVAYANI",
      category: "FREELANCE · CLIENT 107 WEBSITE",
      status: "COMPLETED",
      client: "DEVAYANI JOSHI",
      year: "2026",
      role: "WEB DESIGN, BRANDING & FRONT-END",
      coverImage: "assets/projects/devayani-hero.jpg",
      galleryImages: [
        { src: "assets/projects/devayani-hero.jpg", caption: "Hero Editorial Styling Direction" },
        { src: "assets/projects/devayani-about.jpg", caption: "Founder Story Section" },
        { src: "assets/projects/devayani-gallery.jpg", caption: "Parallax Break Photography" },
        { src: "assets/projects/devayani-logo.png", caption: "Crest Monogram Logo" }
      ],
      summary:
        "Freelance luxury image-consulting website designed and built for Devayani Joshi in warm champagne beige, obsidian rules, and gold script.",
      palette: [
        { hex: "#E8DCC4", role: "CHAMPAGNE CANVAS" },
        { hex: "#000000", role: "OBSIDIAN INK" },
        { hex: "#BFA47D", role: "LUXURY GOLD" },
        { hex: "#F2E8D5", role: "CARD SURFACE" }
      ],
      typography: {
        display: "Playfair Display + Great Vibes Script",
        body: "Lato (400 / 700) · Tracked Caps",
        sample: "DISTINGUISHED by Devayani",
        fontFamily: "Georgia, serif"
      },
      uiElements: ["Sticky Crest Header", "Pricing Tier Toggle", "Guide & Journal Sliders", "Contact Grid"],
      gridSpec: "1200px Container · 0px Sharp Corners · 3-Col Plans",
      caseStudy: {
        problem: "Deliver a refined web presence showcasing consulting programs, pricing tiers, and direct inquiry.",
        overview:
          "Designed and coded the complete responsive site with scroll reveal choreography, pricing toggle, horizontal sliders, and custom crest.",
        metrics: [
          { value: "FREELANCE", label: "CLIENT BUILD" },
          { value: "3", label: "SERVICE TIERS" },
          { value: "100%", label: "CUSTOM CODE" }
        ]
      }
    },
    {
      id: "digital-payment-erp",
      featured: true,
      indexLabel: "04",
      title: "Digital Payment ERP System",
      displayTitle: "DIGITAL PAYMENT ERP",
      category: "ENTERPRISE UX · 8-MODULE FLOW",
      status: "COMPLETED",
      client: "ENTERPRISE FINTECH OPS",
      year: "2026",
      role: "SYSTEM FLOWCHARTS & RBAC UX",
      coverImage: "assets/projects/erp-cover.jpg",
      erpModules: [
        { label: "Employee Hierarchy & RBAC", file: "assets/erp/Employee Hierarchy and RBAC Flowchart.pdf" },
        { label: "Field Operations System", file: "assets/erp/Field Operations System Flowchart.pdf" },
        { label: "Field Ops Module", file: "assets/erp/Field Operations System Module Flowchart.pdf" },
        { label: "Inventory + POS Flow", file: "assets/erp/Inventory + POS Flow Module.pdf" },
        { label: "Machine Deployment", file: "assets/erp/Machine Deployment Workflow.pdf" },
        { label: "Maintenance Team", file: "assets/erp/Maintenance Team Workflow.pdf" },
        { label: "Marketing Team", file: "assets/erp/Marketing Team Workflow.pdf" },
        { label: "Reporting & Monitoring", file: "assets/erp/Reporting & Monitoring Module Flowchart.pdf" }
      ],
      summary:
        "8-module enterprise architecture mapping RBAC roles, POS billing, inventory sync, machine deployment, maintenance, and GST reporting.",
      palette: [
        { hex: "#090D16", role: "CONTROL CANVAS" },
        { hex: "#38BDF8", role: "PROCESS NODES" },
        { hex: "#34D399", role: "RBAC GRANTED" },
        { hex: "#F59E0B", role: "ALERTS & GST" }
      ],
      typography: {
        display: "Inter SemiBold (600) · Module Headers",
        body: "Inter Regular + Node Labels",
        sample: "RBAC Verification -> POS Sync -> GST Report",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["10-Role RBAC Tree", "Offline POS Sync", "Stock Alert Flow", "8 Interactive PDFs"],
      gridSpec: "8 Swimlane Flowchart PDFs · Decision-Tree Architecture",
      caseStudy: {
        problem: "Operations teams lacked unified flow clarity between field staff, POS billing, and compliance reporting.",
        overview:
          "Mapped every permission branch and operational workflow across 8 interactive PDF blueprints available inside this case study.",
        metrics: [
          { value: "8", label: "ERP MODULES" },
          { value: "10+", label: "RBAC ROLES" },
          { value: "E2E", label: "SYSTEM FLOW" }
        ]
      }
    },

    /* ======================== 05–10 EXPANDABLE SINGLE-LINE LIST ======================== */
    {
      id: "android-food-app",
      featured: false,
      indexLabel: "05",
      title: "Android Food Delivery App",
      displayTitle: "ANDROID FOOD APP",
      category: "MOBILE UI/UX · ANDROID APP",
      status: "COMPLETED",
      client: "FOOD DELIVERY CONCEPT",
      year: "2025",
      role: "MOBILE UI/UX & COLOR SYSTEM",
      coverImage: "assets/projects/food-app.jpg",
      figmaUrl: "https://www.figma.com/design/ZVvJ1I8Lde9G5yK0bo0rBi/andriod-food-app?node-id=326-175&t=WaSEMIlTHUCXVi2j-1",
      summary:
        "Playful glassmorphic Android food delivery UI with 3D onboarding, frosted lavender auth card, and searchable food categories.",
      palette: [
        { hex: "#A7A8F9", role: "LAVENDER GLOW" },
        { hex: "#DDDDF8", role: "SOFT SURFACE" },
        { hex: "#4060D8", role: "ROYAL ACTION" },
        { hex: "#8358E5", role: "PRIMARY VIOLET" }
      ],
      typography: {
        display: "Editorial Serif Headline",
        body: "Clean Sans Inputs & Category Labels",
        sample: "The fastest food delivery service",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["3D Rocket Splash", "Frosted Auth Card", "Pill Inputs", "Photo Category Grid"],
      gridSpec: "Android 390×844 · 16px Safe Margin · 2-Col Grid",
      caseStudy: {
        problem: "Standard delivery apps feel crowded during first-time sign-up and category discovery.",
        overview:
          "Designed a friendly 3-screen mobile flow covering onboarding, sign-up, and 6 photo food categories.",
        metrics: [
          { value: "8", label: "PALETTE TOKENS" },
          { value: "6", label: "CATEGORIES" },
          { value: "MOBILE", label: "ANDROID UI" }
        ]
      }
    },
    {
      id: "gov-portal-ui",
      featured: false,
      indexLabel: "06",
      title: "Enhance Government Portal UI",
      displayTitle: "CITIZEN GOV PORTAL",
      category: "GOVTECH · WEB & MOBILE UI",
      status: "COMPLETED",
      client: "PUBLIC DIGITAL SERVICES",
      year: "2026",
      role: "UX MODERNIZATION & ACCESSIBILITY",
      coverImage: "assets/projects/gov-portal.jpg",
      figmaUrl: "https://www.figma.com/make/63eG9NuACtDJgrvLuF88NX/Enhance-Government-Portal-UI?t=sxQT2ZTIO2DJ6owT-1",
      summary:
        "Citizen-first public services portal with plain-language search, service tiles, and a live 4-stage application status tracker.",
      palette: [
        { hex: "#0B1F3A", role: "CIVIC NAVY" },
        { hex: "#0D9488", role: "VERIFIED EMERALD" },
        { hex: "#FFFFFF", role: "CLEAN CANVAS" },
        { hex: "#F1F5F9", role: "CARD SURFACE" }
      ],
      typography: {
        display: "Inter SemiBold (600)",
        body: "Inter Regular · WCAG AA Contrast",
        sample: "Digital Citizen Services — Passport #4821 Approved",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["Search-First Hero", "Service Tiles", "4-Stage Tracker", "Mobile Dashboard"],
      gridSpec: "Responsive Desktop + Mobile · WCAG 2.1 AA",
      caseStudy: {
        problem: "Legacy civic portals hide critical services behind deep menus and unclear status codes.",
        overview:
          "Structured high-frequency services into search-first cards with clear Submitted -> Approved progress tracking.",
        metrics: [
          { value: "4-STEP", label: "STATUS TRACKER" },
          { value: "WCAG AA", label: "ACCESSIBLE" },
          { value: "WEB+APP", label: "RESPONSIVE" }
        ]
      }
    },
    {
      id: "electric-vehicle-ui",
      featured: false,
      indexLabel: "07",
      title: "Electric Vehicle Companion UI",
      displayTitle: "ELECTRIC VEHICLE UI",
      category: "AUTOMOTIVE · EV COCKPIT & APP",
      status: "COMPLETED",
      client: "EV MOBILITY CONCEPT",
      year: "2025",
      role: "AUTOMOTIVE HMI & COMPANION APP",
      coverImage: "assets/projects/ev-app.jpg",
      figmaUrl: "https://www.figma.com/design/gkCpmPIx47YimEvG1JIyTl/Electric-Vehical?node-id=0-1&t=FCEJOaJbXJ8JXJwp-1",
      summary:
        "Dark-mode EV cockpit HMI and smartphone app showing live battery SoC telemetry, charging routes, and regen gauges.",
      palette: [
        { hex: "#070B0E", role: "COCKPIT OBSIDIAN" },
        { hex: "#10B981", role: "REGEN EMERALD" },
        { hex: "#22D3EE", role: "TELEMETRY CYAN" },
        { hex: "#18222B", role: "HUD SURFACE" }
      ],
      typography: {
        display: "Inter Medium (500) · Numeric HUD",
        body: "Inter Regular · Telemetry Units",
        sample: "84% SoC · 412 km Range · +18.4 kWh Regen",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["SoC Battery Ring", "Power / Regen Gauges", "EV Route Map", "Climate Control"],
      gridSpec: "Wide Cockpit Cluster + 390px Companion App",
      caseStudy: {
        problem: "Drivers need instant range clarity and charging stops without visual distraction.",
        overview:
          "Created night-safe high-contrast telemetry arcs synced with remote charging and climate controls on mobile.",
        metrics: [
          { value: "84% / 412", label: "SOC & RANGE" },
          { value: "DUAL", label: "COCKPIT + PHONE" },
          { value: "DARK", label: "NIGHT-SAFE UI" }
        ]
      }
    },
    {
      id: "hackathon-sprint",
      featured: false,
      indexLabel: "08",
      title: "Hackathon — Sprint Studio",
      displayTitle: "HACKATHON SPRINT UI",
      category: "PRODUCT SPRINT · WORKFLOW UI",
      status: "COMPLETED",
      client: "HACKATHON SPRINT",
      year: "2025",
      role: "RAPID PRODUCT DESIGN",
      coverImage: "assets/projects/hackathon.jpg",
      figmaUrl: "https://www.figma.com/design/FIcQ7vDHjVSuOZzN2xxJtv/Hackthon?node-id=0-1&t=CHgOdCRx3xVPHcqS-1",
      summary:
        "48-hour hackathon workspace uniting problem framing, AI prototype cards, live multiplayer cursors, and Kanban boards.",
      palette: [
        { hex: "#0A0A0F", role: "DARK STUDIO" },
        { hex: "#8B5CF6", role: "ELECTRIC VIOLET" },
        { hex: "#F59E0B", role: "SPRINT AMBER" },
        { hex: "#1F1F2B", role: "CARD SURFACE" }
      ],
      typography: {
        display: "Geometric Wide Sans (700)",
        body: "Inter Medium · Compact Labels",
        sample: "SPRINT STUDIO — Problem Framing -> Ship Fast",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["Live Cursors", "Workflow Cards", "Token Swatches", "Sprint Kanban"],
      gridSpec: "Modular 12-Col SaaS Workspace · Dark Tokens",
      caseStudy: {
        problem: "Hackathon teams lose momentum juggling disconnected notes, prototypes, and task boards.",
        overview:
          "Built a focused sprint workspace uniting framing, tokens, and live team status in one dark interface.",
        metrics: [
          { value: "48 HRS", label: "SPRINT BUILD" },
          { value: "LIVE", label: "COLLABORATION" },
          { value: "TOKENS", label: "UI SYSTEM" }
        ]
      }
    },
    {
      id: "zidio-internship",
      featured: false,
      indexLabel: "09",
      title: "1st Project — Zidio",
      displayTitle: "ZIDIO PROJECT",
      category: "INTERNSHIP · SAAS DASHBOARD",
      status: "COMPLETED",
      client: "ZIDIO DEVELOPMENT",
      year: "2025",
      role: "UI/UX DESIGN INTERN",
      coverImage: "assets/projects/zidio.jpg",
      figmaUrl: "https://www.figma.com/design/98Ur7nnJsTQeXziXTXs0HI/-st-project-Zidio?node-id=0-1&t=Yt5f8cWMFgq708kj-1",
      summary:
        "First internship product at Zidio—uniting sprint analytics charts, Kanban boards, and mobile task checklists.",
      palette: [
        { hex: "#0E0F1A", role: "DEEP INDIGO" },
        { hex: "#6366F1", role: "PRIMARY INDIGO" },
        { hex: "#FB7185", role: "CORAL ACCENT" },
        { hex: "#1C1E30", role: "ELEVATED CARD" }
      ],
      typography: {
        display: "Inter SemiBold (600) · KPIs",
        body: "Inter Regular · Task Checklists",
        sample: "15.3K Project Velocity · 99% Sprint Completion",
        fontFamily: "'Inter', sans-serif"
      },
      uiElements: ["Analytics Bar Chart", "Velocity Rings", "Kanban Board", "Mobile Checklist"],
      gridSpec: "Web Dashboard + Dual Mobile Views · 8px Grid",
      caseStudy: {
        problem: "Teams needed one clear dashboard connecting sprint velocity with daily mobile checklists.",
        overview:
          "Designed web analytics and companion mobile task flows with consistent indigo-coral contrast.",
        metrics: [
          { value: "1ST", label: "ZIDIO PROJECT" },
          { value: "WEB+MOB", label: "CROSS-PLATFORM" },
          { value: "KANBAN", label: "TASK FLOW" }
        ]
      }
    },
    {
      id: "author-reader-system",
      featured: false,
      indexLabel: "10",
      title: "Unified Author & Reader System",
      displayTitle: "AUTHOR & READER SYSTEM",
      category: "PUBLISHING · DUAL PLATFORM",
      status: "COMPLETED",
      client: "DIGITAL PUBLISHING",
      year: "2025",
      role: "SYSTEM UX & EDITORIAL UI",
      coverImage: "assets/projects/author-reader.jpg",
      figmaUrl: "https://www.figma.com/design/87TOGqGqAfeVWVOOL0I1HX/Unified-system-for-Author-and-Reader?node-id=0-1&t=lXLNNIsLBv44eVEM-1",
      summary:
        "Dual workspace linking distraction-free manuscript drafting with reader libraries, inline highlights, and margin annotations.",
      palette: [
        { hex: "#181410", role: "DARK CHARCOAL" },
        { hex: "#F3EAD8", role: "WARM PARCHMENT" },
        { hex: "#EAB308", role: "HIGHLIGHT AMBER" },
        { hex: "#2B241D", role: "ESPRESSO SIDEBAR" }
      ],
      typography: {
        display: "Editorial Book Serif",
        body: "Inter Clean UI Controls",
        sample: "Chapter IV: The Quiet Archive",
        fontFamily: "Georgia, serif"
      },
      uiElements: ["Formatting Toolbar", "Chapter Sidebar", "Reader Shelf", "Margin Annotations"],
      gridSpec: "Split Author + Reader Panes · 65ch Measure",
      caseStudy: {
        problem: "Writers and readers work in disconnected apps, losing inline passage feedback.",
        overview:
          "Unified drafting and reading under one warm parchment & charcoal interface with live annotations.",
        metrics: [
          { value: "2-IN-1", label: "AUTHOR + READER" },
          { value: "LIVE", label: "ANNOTATIONS" },
          { value: "FOCUS", label: "EDITORIAL TYPE" }
        ]
      }
    }
  ],

  /* Working 5-Stage Design Process */
  designProcess: [
    {
      step: "01",
      title: "DISCOVER & RESEARCH",
      duration: "STAGE 01",
      headline: "Understand users, constraints, and real workflows first.",
      description:
        "Identify friction points and map business rules—from multi-role ERP permissions to quick mobile checkout goals.",
      deliverables: ["User Research", "Audit", "Problem Framing"],
      blueprint: { tag: "01 / DISCOVERY", nodes: ["User Goal", "Friction", "Scope", "Hypothesis"] }
    },
    {
      step: "02",
      title: "FLOW & ARCHITECTURE",
      duration: "STAGE 02",
      headline: "Structure clear paths, roles, and edge-case states.",
      description:
        "Build clean decision trees, navigation hierarchy, and error/confirmation flows before visual polish.",
      deliverables: ["User Flows", "RBAC Logic", "Site Map"],
      blueprint: { tag: "02 / FLOW", nodes: ["Entry", "Decision", "Action", "Confirm"] }
    },
    {
      step: "03",
      title: "WIREFRAME & GRID",
      duration: "STAGE 03",
      headline: "Validate layout balance on a strict 8px spacing grid.",
      description:
        "Test hierarchy, thumb reach, and scannability across desktop and mobile viewports.",
      deliverables: ["Wireframes", "8px Grid", "Breakpoints"],
      blueprint: { tag: "03 / WIREFRAME", nodes: ["2-Col Grid", "Spacing", "Hierarchy", "Mobile"] }
    },
    {
      step: "04",
      title: "VISUAL & PROTOTYPE",
      duration: "STAGE 04",
      headline: "Craft color tokens, typography, and clickable prototypes.",
      description:
        "Design cohesive palettes, accessible contrast ratios, reusable components, and interactive Figma flows.",
      deliverables: ["Color Palette", "Typography", "Prototype"],
      blueprint: { tag: "04 / VISUAL UI", nodes: ["Colors", "Type Scale", "Components", "Motion"] }
    },
    {
      step: "05",
      title: "TEST & HANDOFF",
      duration: "STAGE 05",
      headline: "Verify usability and ship clean specs or front-end code.",
      description:
        "Review interactions, contrast, and responsive alignment—delivering Figma specs or HTML/CSS/JS & basic React builds.",
      deliverables: ["UX Testing", "QA Check", "Dev Handoff"],
      blueprint: { tag: "05 / SHIP", nodes: ["Test Flow", "WCAG AA", "Specs", "Launch"] }
    }
  ],

  services: [
    {
      number: "01.",
      title: "UI/UX & PRODUCT DESIGN",
      description:
        "My core strength: user flows, wireframes, design systems, and clickable Figma prototypes focused on clarity and ease of use."
    },
    {
      number: "02.",
      title: "FREELANCE WEB & BRAND",
      description:
        "Complete websites, logos, and packaging for clients (like Distinguished by Devayani and ongoing Délisse Tiramisu)—open to discuss your project."
    },
    {
      number: "03.",
      title: "DESIGN SYSTEMS & TOKENS",
      description:
        "Consistent color palettes, typography scales, and reusable components built cleanly for handoff."
    },
    {
      number: "04.",
      title: "DESIGN-TO-CODE COLLABORATION",
      description:
        "Working familiarity with HTML/CSS/JS, Basic React, Basic Java, and Basic Spring Boot so designs translate smoothly into production."
    }
  ],

  skills: {
    design: [
      { name: "UI/UX & Product Design", level: "CORE STRENGTH" },
      { name: "Figma & Interactive Prototyping", level: "CORE STRENGTH" },
      { name: "Design Systems, Color & Typography", level: "CORE STRENGTH" },
      { name: "Wireframing & ERP Flowcharts", level: "CORE STRENGTH" },
      { name: "Brand Identity & Packaging", level: "FREELANCE" }
    ],
    code: [
      { name: "HTML, CSS & Responsive Grid", level: "WORKING KNOWLEDGE" },
      { name: "Basic React", level: "BASIC / LEARNING" },
      { name: "Basic Java", level: "BASIC / LEARNING" },
      { name: "Basic Spring Boot", level: "BASIC / LEARNING" },
      { name: "Note", level: "DESIGN-FIRST · OKAY AT CODE" }
    ]
  },

  experience: [
    {
      num: "01.",
      title: "Freelance UI/UX & Brand Designer",
      meta: "FREELANCE · 2024 – PRESENT",
      summary:
        "Open for freelance discussions. Delivered Distinguished by Devayani (client website & branding) and currently working on Délisse Tiramisu (logo, packaging & campaign design — in progress).",
      links: [
        { label: "DISTINGUISHED BY DEVAYANI ↗", workId: "distinguished-devayani" },
        { label: "DÉLISSE TIRAMISU (IN PROGRESS) ↗", workId: "delisse-tiramisu" }
      ]
    },
    {
      num: "02.",
      title: "Product & UI/UX Design Intern — Zidio & Product Labs",
      meta: "EXPERIENCE · 2023 – 2024",
      summary:
        "Designed SaaS analytics dashboards, task flows, and interactive Figma prototypes alongside product and engineering teams."
    }
  ],

  education: [
    {
      num: "01.",
      title: "Artificial Intelligence & Data Science (Engineering)",
      institution: "Suman Ramesh Tulsiani Technical Campus",
      meta: "EDUCATION · 2022 – 2025",
      summary:
        "Completed engineering in Artificial Intelligence & Data Science at Suman Ramesh Tulsiani Technical Campus (2022–2025), uniting analytical thinking with human-centered product design."
    },
    {
      num: "02.",
      title: "Diploma in Information Technology",
      institution: "Government Polytechnic Gondia",
      meta: "EDUCATION · 2019 – 2022",
      summary:
        "Joined in 2019 and completed Diploma in Information Technology at Government Polytechnic Gondia (2019–2022), building core software, web, and interface foundations."
    }
  ],

  poems: [
    {
      num: "01",
      cardLabel: "QUIET CRAFT",
      title: "Between the Grid and the Breath",
      stanzas: [
        [
          "Before the pixel learns to glow,",
          "there is a quiet space we owe—",
          "to pause between what eyes demand,",
          "and what the mind can understand."
        ],
        [
          "Not every edge needs noise to speak;",
          "the truest lines are calm and sleek.",
          "In empty space, the meaning stays—",
          "a silent craft that outlives praise."
        ]
      ]
    },
    {
      num: "02",
      cardLabel: "STILL LIGHT",
      title: "Light on Obsidian",
      stanzas: [
        [
          "We shape with shadow, glass, and time,",
          "each subtle curve a quiet rhyme.",
          "Where contrast turns the dark to grace,",
          "and stillness finds its rightful place."
        ],
        [
          "A single breath inside the frame,",
          "a rhythm nothing needs to name—",
          "when form and feeling move as one,",
          "the hardest work is softly done."
        ]
      ]
    },
    {
      num: "03",
      cardLabel: "UNFINISHED LINES",
      title: "Unfinished Lines",
      stanzas: [
        [
          "A hundred sketches on the floor,",
          "each version teaching something more:",
          "to strip away what steals the light,",
          "until the simplest line feels right."
        ],
        [
          "For beauty hides in what we spare,",
          "in measured pause and thoughtful air—",
          "a human hand behind the screen,",
          "in every quiet space between."
        ]
      ]
    }
  ]
};
