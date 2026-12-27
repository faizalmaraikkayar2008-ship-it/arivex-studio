/**
 * ============================================================
 *  ARIVEX STUDIO — EASY EDIT CONFIG & CONTENT
 *  Update defaults here (or edit live via Admin Mode inside Settings).
 * ============================================================
 */

const ADMIN_PASSCODE = "arivex2026";

const AGENCY_CONFIG = {
  name: "Arivex Studio",
  // Default clickable Phone links (editable in Admin Portal)
  phoneNumber: "+910000000000",
  phoneDisplay: "+91 00000 00000",
  phoneNumber2: "+910000000001",
  phoneDisplay2: "+91 00000 00001",
  phoneNumber3: "+910000000002",
  phoneDisplay3: "+91 00000 00002",
  // Default Instagram ID / URL (editable in Admin Mode)
  instagramUrl: "https://instagram.com/your_instagram_id",
  instagramHandle: "@your_instagram_id",
  // Default email receiving FormSubmit inquiry notifications (editable in Admin Mode)
  notifyEmail: "arivexstudio@gmail.com",
  availability: "Available for Projects",
  vision:
    "To empower businesses, creators, and students with next-generation websites, apps, and AI-powered visual storytelling",
  mission:
    "Delivering innovative, high-converting digital products, software solutions, and creative media under one roof"
};

const SERVICES = [
  {
    id: "web-app",
    title: "Web & App Development",
    category: "Websites & Apps",
    description:
      "Bespoke websites, dashboards, and mobile apps engineered for speed, clarity, and lasting performance.",
    highlights: [
      "Custom Web Applications",
      "Mobile App iOS & Android",
      "UI/UX Design",
      "API & Cloud Setup"
    ],
    icon: "code"
  },
  {
    id: "ai-video",
    title: "AI Video Generation",
    category: "AI Videos",
    description:
      "Cinematic AI-directed ad films and visual storytelling crafted to captivate audiences across every screen.",
    highlights: [
      "AI Ad Videos",
      "Cinematic AI Storytelling",
      "Custom AI Avatars",
      "Brand Promo Visuals"
    ],
    icon: "sparkles"
  },
  {
    id: "video-editing",
    title: "Creative Video Editing",
    category: "Video Editing",
    description:
      "High-retention cuts, dynamic motion graphics, and filmic color grading tailored for creators and brands.",
    highlights: [
      "Instagram Reels & Shorts",
      "YouTube Long-Form",
      "Motion Graphics & VFX",
      "Color Grading & Sound"
    ],
    icon: "film"
  },
  {
    id: "photo-editing",
    title: "Photo Editing & Retouching",
    category: "Photo Editing",
    description:
      "Studio-grade editorial retouching, product enhancement, and balanced color finishing for crisp visuals.",
    highlights: [
      "High-End Portrait Retouching",
      "Product Photo Enhancement",
      "Background & Object Removal",
      "Color Correction"
    ],
    icon: "aperture"
  },
  {
    id: "thumbnail-design",
    title: "Thumbnail Design",
    category: "Photo Editing",
    description:
      "Scroll-stopping YouTube and social thumbnails designed with bold typography and proven click appeal.",
    highlights: [
      "High-CTR YouTube Thumbnails",
      "Custom Typography & Glow",
      "Gaming & Tech Thumbnails",
      "A/B Test Variants"
    ],
    icon: "image"
  },
  {
    id: "landing-pages",
    title: "Landing Pages",
    category: "Websites & Apps",
    description:
      "Fast-loading campaign and sales pages engineered with clear hierarchy to turn visitors into leads.",
    highlights: [
      "High-Converting Sales Pages",
      "Fast Responsive Layouts",
      "Lead Capture Integration",
      "SEO & Speed Optimized"
    ],
    icon: "layout"
  },
  {
    id: "website-redesign",
    title: "Website Redesign",
    category: "Websites & Apps",
    description:
      "Transforming dated websites into modern, mobile-responsive digital experiences built for today's buyers.",
    highlights: [
      "Modern UI/UX Overhaul",
      "Mobile Responsiveness Fix",
      "Dark/Light Theme Upgrade",
      "Performance Boost"
    ],
    icon: "refresh"
  },
  {
    id: "pitch-decks",
    title: "PPT & Pitch Decks",
    category: "Websites & Apps",
    description:
      "Investor-ready startup decks and corporate presentations with sharp narrative structure and custom visuals.",
    highlights: [
      "Startup Investor Pitch Decks",
      "Corporate Presentations",
      "Custom Infographics & Charts",
      "Clean Animated Slides"
    ],
    icon: "presentation"
  },
  {
    id: "hackathon-projects",
    title: "Hackathon Projects",
    category: "Websites & Apps",
    description:
      "Rapidly built full-stack prototypes and working app MVPs ready for live judging demos and showcases.",
    highlights: [
      "Full-Stack Software Prototypes",
      "AI & Web App MVPs",
      "Live Demo Deployment",
      "Technical Documentation"
    ],
    icon: "trophy"
  },
  {
    id: "logo-design",
    title: "Logo Design",
    category: "Photo Editing",
    description:
      "Memorable, scalable brand marks crafted with balanced geometry for both dark and light environments.",
    highlights: [
      "Luxury Brand Identity",
      "Dark & Light Logo Variants",
      "Vector & High-Res Files",
      "Social Media Kit"
    ],
    icon: "pen"
  }
];

const PORTFOLIO_CATEGORIES = [
  "All",
  "Web & App Development",
  "AI Video Generation",
  "Creative Video Editing",
  "Photo Editing & Retouching",
  "Thumbnail Design",
  "Landing Pages",
  "Website Redesign",
  "PPT & Pitch Decks",
  "Hackathon Projects",
  "Logo Design"
];

/**
 * Add permanent projects here if desired (or use Admin Mode -> + Add Project in browser).
 */
const PORTFOLIO_ITEMS = [];

/**
 * Arivex Studio — 5-Member Collective
 */
const TEAM_MEMBERS = [
  {
    name: "Mohammed Faizal",
    monogram: "MF",
    badge: "Co-Founder",
    role: "Web & App Development",
    focus: "Full-Stack Web & UI Systems",
    bio: "Architecting custom websites, full-stack web applications, and high-performance Android & iOS mobile apps tailored for modern businesses.",
    expertise: ["Custom Websites", "Full-Stack Web Apps", "Android & iOS Apps", "Scalable Architecture"],
    icon: "code-globe"
  },
  {
    name: "Jayapal",
    monogram: "JP",
    badge: "Co-Founder",
    role: "Web & App Development",
    focus: "Mobile Apps & Interactive Layers",
    bio: "Crafting sleek user interfaces, responsive web platforms, and scalable full-stack software solutions with seamless user experience.",
    expertise: ["UI Engineering", "Responsive Platforms", "Full-Stack Software", "UX Optimization"],
    icon: "mobile-layers"
  },
  {
    name: "Rajashekar",
    monogram: "RS",
    badge: "Co-Founder",
    role: "AI Video Generation & AI Ad Videos",
    focus: "Cinematic AI Storytelling & Ads",
    bio: "Producing next-generation AI commercial ads, cinematic storytelling, and high-converting brand promo visuals powered by advanced AI workflows.",
    expertise: ["AI Commercial Ads", "Cinematic Storytelling", "Brand Promo Visuals", "AI Video Workflows"],
    icon: "ai-reel"
  },
  {
    name: "Lingeshwaran",
    monogram: "LW",
    badge: "Co-Founder",
    role: "Creative Video Editing",
    focus: "Pacing, VFX & Color Grading",
    bio: "Delivering high-retention Instagram Reels, YouTube videos, dynamic motion graphics, VFX, and cinematic color grading.",
    expertise: ["Instagram Reels", "YouTube Edits", "Motion Graphics & VFX", "Color Grading"],
    icon: "clapperboard"
  },
  {
    name: "Mothi",
    monogram: "MT",
    badge: "Co-Founder",
    role: "Photo Editing & Visual Retouching",
    focus: "Editorial Retouching & Finishing",
    bio: "Specializing in studio-grade photo retouching, product visual enhancements, high-CTR thumbnails, and luxury brand designs.",
    expertise: ["Portrait Retouching", "Product Visuals", "High-CTR Thumbnails", "Luxury Brand Design"],
    icon: "aperture"
  }
];
