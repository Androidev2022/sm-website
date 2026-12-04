export type CaseStudy = {
  slug: string;
  category: string;
  tag: string;
  tagColor: string;
  /** Short title used on the listing card */
  title: string;
  /** Long title used on the detail page hero */
  heroTitle: string;
  description: string;
  heroDescription: string;
  /** Hero / card image. If missing, the client logo (or name) is shown instead. */
  image?: string;
  /** "cover" makes a full-page screenshot fill the card's image panel edge to edge */
  imageFit?: "contain" | "cover";
  /** Client logo, used when there is no project image */
  logo?: string;
  /**
   * Results figures. First 4 show on the listing card, all show on the detail page.
   * Leave empty until real, client-approved numbers are available — the block is hidden.
   */
  metrics: { value: string; label: string }[];
  duration?: string;
  services: string;
  client: string;
  industry?: string;
  engagementType?: string;
  liveUrl?: string;
  /** Optional long-form write-up (e.g. the full Tefal story) */
  fullStoryHref?: string;
  /** Optional: the five story cards on the detail page. Hidden when missing. */
  story?: {
    challenge: string;
    approach: string;
    solution: string;
    technology: string;
    results: string;
  };
  /** Hidden on the detail page when empty */
  techStack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "tefal-india",
    category: "E-Commerce",
    tag: "E-Commerce",
    tagColor: "bg-emerald-50 text-emerald-600 border-emerald-100",
    title: "E-Commerce Growth Boost for Tefal India",
    heroTitle: "Digital Experience Optimization for Tefal India",
    description:
      "Redesigned the shopping journey, improved product discoverability and optimised checkout to drive double-digit conversion growth across the D2C store.",
    heroDescription:
      "Enhancing user journeys, product discoverability, and driving double-digit growth for India's leading cookware and small appliances brand.",
    image: "/images/tefal-hero-mockup.png",
    metrics: [
      { value: "+156%", label: "Organic Traffic" },
      { value: "+142%", label: "E-commerce Revenue" },
      { value: "+87%", label: "Conversion Rate" },
      { value: "+65%", label: "Keyword Rankings" },
      { value: "4.9/5", label: "Client Happiness" },
    ],
    duration: "6 Months",
    services: "SEO, CRO, Content Marketing",
    client: "Tefal India",
    industry: "Home & Kitchen",
    engagementType: "Audit & Redesign",
    liveUrl: "https://www.tefal.co.in",
    fullStoryHref: "/casedetails",
    story: {
      challenge:
        "Low product discoverability and complex user journeys were impacting engagement and conversions.",
      approach:
        "We followed a research-led, user-first approach to simplify journeys and optimize every touchpoint.",
      solution:
        "A modern, scalable digital experience built for discovery, engagement and seamless commerce.",
      technology:
        "A future-ready technology stack ensuring performance, scalability and continuous optimization.",
      results:
        "Measurable improvements across traffic, revenue, and key engagement metrics.",
    },
    techStack: ["React", "Next.js", "TypeScript", "Node.js", "MySQL", "AWS", "Cloudflare", "Redis", "Google Analytics", "Sentry"],
  },
  {
    // TODO: add results figures, industry, duration, story and tech stack.
    slug: "ufs-unified-systems",
    category: "Web & Mobile App",
    tag: "Web & Mobile App",
    tagColor: "bg-violet-50 text-violet-600 border-violet-100",
    title: "Construction Site Operations Platform for UFS",
    heroTitle: "One Web & Mobile Platform for UFS Construction Operations",
    description:
      "Built a Laravel web panel and React Native mobile app that replaced Excel, WhatsApp and manual reports with one system for CRM, projects, sites, safety and live dashboards.",
    heroDescription:
      "A centralised construction project management and site operations platform, from leads and quotations to daily site reports and management dashboards.",
    metrics: [],
    image: "/case-studies/ufs-showcase.jpg",
    imageFit: "cover",
    services: "Website, Mobile App, UI/UX Design",
    client: "UFS Unified Systems",
    industry: "Construction",
    engagementType: "Web & App Development",
    fullStoryHref: "/ufs-casedetails",
    techStack: [],
  },
  {
    // TODO: add results figures and tech stack.
    slug: "co-build",
    category: "Web App",
    tag: "PropTech Web App",
    tagColor: "bg-orange-50 text-orange-600 border-orange-100",
    title: "Real Estate Investment Platform & Simulator for Co Build",
    heroTitle: "A Bilingual Real Estate Investment Platform for Co Build",
    description:
      "Built Co Build's English and Arabic investment platform with invite-only access, project discovery, an investment dashboard, the COBUILD Simulator and an admin panel.",
    heroDescription:
      "A platform where people discover construction projects, follow funding and progress, and try investing with demo coins in the COBUILD Simulator.",
    metrics: [],
    image: "/case-studies/co-build.png",
    imageFit: "cover",
    services: "Web App, Admin Panel, UI/UX Design",
    client: "Co Build",
    industry: "Real Estate & PropTech",
    engagementType: "Web App Development",
    fullStoryHref: "/cobuild-casedetails",
    liveUrl: "https://cobuild-simulator-frontend.vercel.app",
    techStack: [],
  },
  {
    // TODO: add results figures and tech stack.
    slug: "astrokama",
    category: "Astrology & E-Learning",
    tag: "Astrology & E-Learning",
    tagColor: "bg-amber-50 text-amber-600 border-amber-100",
    title: "Astrology Courses & Consultation Platform for Astrokama",
    heroTitle: "An Astrology Learning & Consultation Platform for Astrokama",
    description:
      "Turned Astrokama's astrology website into one platform for consultation booking, astrology courses and student fees, articles and an online store, run from a single admin panel.",
    heroDescription:
      "One platform for learning and guidance: astrology courses with a dedicated student corner, plus an online form to book a consultation with Astrologer Suvendu Paul.",
    image: "/case-studies/astrokama-showcase.jpg",
    imageFit: "cover",
    metrics: [],
    services: "Website, LMS, Booking & E-commerce",
    client: "Astrokama",
    industry: "Astrology & Spiritual Education",
    engagementType: "Web Design & Development",
    fullStoryHref: "/astrokama-casedetails",
    liveUrl: "https://astrokama.com/",
    techStack: [],
  },
  {
    // TODO: add project image, results figures, duration, story and tech stack.
    slug: "maharaja-whiteline",
    category: "Consumer Brand",
    tag: "Consumer Brand",
    tagColor: "bg-rose-50 text-rose-600 border-rose-100",
    title: "Digital Experience for Maharaja Whiteline",
    heroTitle: "Strengthening the Digital Presence of Maharaja Whiteline",
    description:
      "Partnered with Maharaja Whiteline to strengthen its digital presence, making products easier to discover and the brand easier to engage with online.",
    heroDescription:
      "A refreshed digital experience that helps customers discover Maharaja Whiteline's products and connect with the brand.",
    logo: "/logos/maharaja.png",
    metrics: [],
    services: "Design & Development",
    client: "Maharaja Whiteline",
    industry: "Home Appliances",
    techStack: [],
  },
  {
    // TODO: add results figures, duration, story, tech stack and live URL.
    slug: "chitravali",
    category: "E-commerce",
    tag: "Art E-commerce",
    tagColor: "bg-orange-50 text-orange-600 border-orange-100",
    title: "Art Gallery & Stock Image Store for Chitravali",
    heroTitle: "An Online Art Gallery & Stock Image Store for Chitravali",
    description:
      "Built Chitravali's e-commerce website for buying curated original and vintage Indian artworks and licensing premium stock images, with instant downloads and secure checkout.",
    heroDescription:
      "One store for physical art and digital images: curated Indian artworks shipped to the door, and high-res stock images ready to download right after purchase.",
    image: "/case-studies/chitravali.png",
    imageFit: "cover",
    metrics: [],
    services: "E-commerce Website, UI/UX Design",
    client: "Chitravali",
    industry: "Art & Stock Images",
    engagementType: "E-commerce Design & Development",
    techStack: [],
  },
];

export const getCaseStudy = (slug: string) => caseStudies.find((c) => c.slug === slug);

export const testimonials = [
  {
    quote:
      "SM Solutions transformed our online store. The new experience is fast, beautiful and our conversions have never been higher.",
    name: "Anil Sharma",
    role: "Head of Digital, Tefal India",
    avatar: "/images/testimonial/anil-sharma.png",
  },
  {
    quote:
      "Their team understood our funnel better than we did. Qualified demos tripled within a single quarter.",
    name: "Sandeep Sharma",
    role: "Marketing Director, SaaS Co.",
    avatar: "/images/testimonial/sandeep-sharma.png",
  },
  {
    quote:
      "Professional, data-driven and genuinely invested in our growth. Highly recommend SM Solutions.",
    name: "Akash Verma",
    role: "Founder, Realty Group",
    avatar: "/akash.png",
  },
];
