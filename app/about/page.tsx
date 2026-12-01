"use client";
// app/about/page.tsx  (header & footer come from app/layout.tsx)
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Poppins, Inter } from "next/font/google";
import {
  BrainCircuit,
  ChevronRight,
  Eye,
  Target,
  Rocket,
  TrendingUp,
  Crosshair,
  Lightbulb,
  Puzzle,
  Handshake,
  Award,
  Compass,
  PenTool,
  Code,
  Smartphone,
  Cloud,
  Search,
  Layers,
  Users,
  Building2,
  Globe,
  MapPin,
  ArrowRight,
} from "lucide-react";
import { WHATSAPP_URL } from "@/lib/contact";

const poppins = Poppins({ subsets: ["latin"], weight: ["500", "600", "700"], variable: "--font-heading", display: "swap" });
const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-body", display: "swap" });

// ── Design tokens (from the About design) ───────────────────────────────────
const C = {
  heading: "#3D3C55",
  body: "#5B5F78",
  muted: "#7C8199",
  blue: "#3B82F6",
  blueDark: "#2F6FE4",
  starOff: "#C9D8F5",
  red: "#E5484D",
};

// ── Data ─────────────────────────────────────────────────────────────────────
type Stat = { value: number; prefix?: string; suffix: string; decimals?: number; label: string; rating: number };

const HERO_STATS = [
  { value: "10+", label: ["Years of", "Experience"] },
  { value: "475+", label: ["Projects", "Delivered"] },
];

const METRICS: Stat[] = [
  { value: 75, prefix: "$", suffix: "M +", label: "Revenue Generated", rating: 4.5 },
  { value: 350, suffix: " +", label: "Successful Projects", rating: 5 },
  { value: 100, suffix: " +", label: "Clients Worldwide", rating: 3.5 },
  { value: 4.9, suffix: "/5", decimals: 1, label: "Client Satisfaction", rating: 4.5 },
];

const PILLARS = [
  { icon: BrainCircuit, title: "Data-Driven", text: "Lorem ipsum dolor sit amet consectetur. Et." },
  { icon: Eye, title: "Transparent", text: "Lorem ipsum dolor sit amet consectetur." },
  { icon: Target, title: "Result-Focused", text: "Lorem ipsum dolor sit amet consectetur." },
];

const JOURNEY = [
  { year: "2005", icon: Rocket, title: "Founded", text: "Lorem ipsum dolor sit amet consectetur. Fermentum sapien ac bibendum ac semper a. Rutrum netus odio blandit erat facilisi. Adipiscing vivamus." },
  { year: "2010", icon: TrendingUp, title: "Growth Phase", text: "Lorem ipsum dolor sit amet consectetur. Quis nec sapien vestibulum molestie quam ac. Rutrum netus odio blandit erat facilisi. Adipiscing vivamus. Fermentum sapien ac bibendum ac semper a." },
  { year: "2015", icon: Crosshair, title: "Global Reach", text: "Lorem ipsum dolor sit amet consectetur. Quis nec sapien vestibulum molestie quam ac. Rutrum netus odio blandit erat facilisi. Adipiscing vivamus. Fermentum sapien ac bibendum ac semper a." },
  { year: "2026", icon: Lightbulb, title: "Continued Innovation", text: "Lorem ipsum dolor sit amet consectetur. Quis nec sapien vestibulum molestie quam ac. Rutrum netus odio blandit erat facilisi. Adipiscing vivamus. Fermentum sapien ac bibendum ac semper a. Rutrum netus odio blandit erat facilisi. Adipiscing vivamus." },
];

const VALUES = [
  { icon: Lightbulb, title: "Innovation" },
  { icon: Puzzle, title: "Integrity" },
  { icon: Handshake, title: "Collaboration" },
  { icon: Award, title: "Excellence" },
];
const VALUE_TEXT = "Lorem ipsum dolor sit amet consectetur. Lorem ipsum dolor sit amet consectetur.";

const TEAM = [
  { name: "Zane Sorell", role: "CEO", bio: "Enjoys adventurous travel, seeks new cultures and offbeat destinations", photo: "/about/team/zane-sorell.jpg" },
  { name: "Maya Mathy", role: "Founder", bio: "Pop music lover, seeks joy and exciting pop concerts", photo: "/about/team/maya-mathy.jpg" },
  { name: "Alexis Jensen", role: "CTO", bio: "Bookworm, creative software developer with precision", photo: "/about/team/alexis-jensen.jpg" },
  { name: "Keira Battye", role: "Product Designer", bio: "Creative painter capturing beauty with imaginative artwork", photo: "/about/team/keira-battye.jpg" },
  { name: "Dominic Game", role: "3D Artist", bio: "Football enthusiast, enjoys movie nights with friends", photo: "/about/team/dominic-game.jpg" },
];

const TESTIMONIALS = [
  { name: "Elizabeth", city: "Chicago" },
  { name: "Catherine", city: "New York" },
  { name: "Victoria", city: "Washington, DC" },
  { name: "Olivia", city: "Austin" },
  { name: "Sophia", city: "Seattle" },
  { name: "Amelia", city: "Boston" },
].map((t) => ({ ...t, text: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore" }));

// ── New sections data ────────────────────────────────────────────────────────
const WHO_WE_ARE = [
  "SM Solutions is a digital consulting and engineering company working at the intersection of business strategy, design and technology.",
  "We partner with businesses to understand their challenges, identify opportunities and translate ideas into practical digital solutions — from websites and mobile applications to enterprise platforms, custom software and connected digital ecosystems.",
  "Our approach combines strategic thinking, thoughtful design and engineering expertise. Whether building a new product, modernising an existing platform or supporting ongoing digital growth, we focus on creating solutions that work for businesses and the people who use them.",
  "We believe technology should do more than function. It should simplify complexity, improve experiences and create measurable value.",
];

const VISION = {
  title: "To be a trusted digital transformation and engineering partner for businesses building what comes next.",
  text: "We aspire to create lasting partnerships, deliver technology that makes a difference and continuously evolve alongside the businesses and industries we serve.",
};

// Each card links to the Services page — swap href for a specific service URL if needed
const CAPABILITIES = [
  { no: "01", icon: Compass, title: "Strategy & Consulting", text: "Business analysis, digital strategy, product discovery, technology consulting and solution architecture.", href: "/services" },
  { no: "02", icon: PenTool, title: "Experience & Product Design", text: "UX research, product strategy, UI/UX design, wireframing, prototyping and design systems.", href: "/services" },
  { no: "03", icon: Code, title: "Digital Engineering", text: "Websites, e-commerce platforms, enterprise applications, SaaS products and custom software.", href: "/services" },
  { no: "04", icon: Smartphone, title: "Mobile & Connected Experiences", text: "Android and iOS applications, cross-platform development, APIs and connected digital experiences.", href: "/services" },
  { no: "05", icon: Cloud, title: "Cloud & Infrastructure", text: "Cloud deployment, DevOps, infrastructure management, performance optimisation and ongoing maintenance.", href: "/services" },
  { no: "06", icon: TrendingUp, title: "Digital Growth & Optimisation", text: "SEO, digital marketing, analytics, conversion optimisation and continuous improvement.", href: "/services" },
];

const APPROACH = [
  { icon: Search, title: "Understand", text: "We start by understanding your business, objectives, users and challenges." },
  { icon: Layers, title: "Strategise", text: "We identify opportunities, define priorities and establish the right solution direction." },
  { icon: Code, title: "Design & Engineer", text: "We translate the strategy into intuitive experiences and reliable digital solutions." },
  { icon: Rocket, title: "Launch & Evolve", text: "We deploy, optimise and support solutions as business requirements evolve." },
];

const EXPERIENCE = [
  { icon: Building2, title: "Cross-Industry Experience", text: "Working across different business sectors, operating models and organisational needs." },
  { icon: Layers, title: "End-to-End Delivery", text: "Strategy, design, engineering, deployment and ongoing optimisation." },
  { icon: Users, title: "Flexible Team Structure", text: "An in-house core supported by specialist expertise." },
  { icon: Globe, title: "Global Client & Workflow Engagement", text: "India-based delivery serving businesses across markets — from focused digital initiatives to complex, multi-phase programmes, with support beyond initial delivery." },
];

const TEAM_MODEL = [
  { icon: Users, title: "In-House Core Team", sub: "Strategy • Design • Engineering" },
  { icon: Layers, title: "Specialist Resources", sub: "Domain & technology expertise" },
  { icon: Handshake, title: "Trusted Partners", sub: "Extended capabilities when needed" },
];

// Only approved client logos (same files as the Portfolio page)
const CLIENT_LOGOS = [
  { name: "Tefal", logo: "/portfolio/brands/tefal.png", size: "h-7 md:h-8" },
  { name: "Del Monte", logo: "/portfolio/brands/delmonte.png", size: "h-11 md:h-12" },
  { name: "Maharaja Whiteline", logo: "/portfolio/brands/maharaja.png", size: "h-9 md:h-10" },
  { name: "LMHI", logo: "/logos/lmhi.webp", size: "h-8 md:h-9" },
  { name: "Ayana Properties", logo: "/portfolio/brands/ayana.png", size: "h-9 md:h-10" },
];

// ── Small pieces ─────────────────────────────────────────────────────────────
function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        obs.disconnect();
      }
    }, { threshold, rootMargin: "0px 0px -40px 0px" });
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return { ref, inView };
}

function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const { ref, inView } = useInView<HTMLDivElement>(0.1);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "none" : "translateY(28px)",
        transition: `opacity .7s cubic-bezier(.22,1,.36,1) ${delay}ms, transform .7s cubic-bezier(.22,1,.36,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function Eyebrow({ children, center = false }: { children: React.ReactNode; center?: boolean }) {
  return (
    <p className={`flex items-center gap-1.5 text-[13px] font-semibold tracking-wide uppercase ${center ? "justify-center" : ""}`} style={{ color: C.blue }}>
      <span className="pulse-dot inline-block w-1.5 h-1.5 rounded-full" style={{ background: C.blue }} />
      {children}
    </p>
  );
}

function Stars({ rating, color = C.blue, off = C.starOff, size = 15 }: { rating: number; color?: string; off?: string; size?: number }) {
  return (
    <div className="flex gap-1 justify-center">
      {Array.from({ length: 5 }).map((_, i) => {
        const fill = Math.max(0, Math.min(1, rating - i)); // 0, 0.5 or 1
        const id = `s-${color.replace("#", "")}-${i}-${fill}`;
        return (
          <svg key={i} width={size} height={size} viewBox="0 0 24 24" aria-hidden>
            <defs>
              <linearGradient id={id}>
                <stop offset={`${fill * 100}%`} stopColor={color} />
                <stop offset={`${fill * 100}%`} stopColor={off} />
              </linearGradient>
            </defs>
            <path fill={`url(#${id})`} d="M12 2.5l2.94 6.1 6.56.9-4.8 4.6 1.2 6.6L12 17.6l-5.9 3.1 1.2-6.6-4.8-4.6 6.56-.9z" />
          </svg>
        );
      })}
    </div>
  );
}

function Counter({ s, start }: { s: Stat; start: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    const t0 = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min((now - t0) / 1600, 1);
      setN(s.value * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, s.value]);
  return (
    <>
      {s.prefix}
      {s.decimals ? n.toFixed(s.decimals) : Math.round(n)}
      {s.suffix}
    </>
  );
}

// Image that hides itself if the file is missing
function SafeImg(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  const [failed, setFailed] = useState(false);
  if (failed) return null;
  // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
  return <img {...props} onError={() => setFailed(true)} />;
}

// Brand icons for team socials (lucide no longer ships brand logos)
const SocialIcon = ({ d, label }: { d: string; label: string }) => (
  <a href="#" aria-label={label} className="text-slate-400 hover:text-blue-500 transition-colors">
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d={d} /></svg>
  </a>
);
const ICONS = {
  facebook: "M12 2a10 10 0 0 0-1.56 19.88v-7H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v7A10 10 0 0 0 12 2z",
  github: "M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.58 9.58 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2z",
  linkedin: "M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.34 18.34H5.67V9.75h2.67v8.59zM7 8.58a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zm11.34 9.76h-2.67v-4.18c0-1 0-2.28-1.39-2.28s-1.6 1.09-1.6 2.21v4.25H10V9.75h2.56v1.17h.04a2.8 2.8 0 0 1 2.52-1.39c2.7 0 3.2 1.78 3.2 4.09v4.72z",
};

// ── Page ─────────────────────────────────────────────────────────────────────
export default function AboutUsPage() {
  const [scrollY, setScrollY] = useState(0);
  const metrics = useInView<HTMLDivElement>(0.3);
  const journey = useInView<HTMLDivElement>(0.2);

  // team slider
  const teamRef = useRef<HTMLDivElement>(null);
  const [teamProgress, setTeamProgress] = useState({ left: 0, width: 1 });

  // testimonials
  const pages = Math.ceil(TESTIMONIALS.length / 3);
  const [tPage, setTPage] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const el = teamRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth / el.scrollWidth;
      const l = el.scrollLeft / el.scrollWidth;
      setTeamProgress({ left: l, width: w });
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  useEffect(() => {
    const t = setInterval(() => setTPage((p) => (p + 1) % pages), 6000);
    return () => clearInterval(t);
  }, [pages]);

  // magnetic buttons
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".magnetic");
    const move = (e: MouseEvent) => {
      const b = e.currentTarget as HTMLElement;
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.25}px)`;
    };
    const leave = (e: MouseEvent) => ((e.currentTarget as HTMLElement).style.transform = "translate(0,0)");
    els.forEach((el) => {
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
    });
    return () =>
      els.forEach((el) => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      });
  }, []);

  const scrollProgress =
    typeof window !== "undefined" ? Math.min(scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1), 1) : 0;

  const card = "bg-white rounded-[20px] shadow-[0_8px_30px_rgba(88,96,160,0.07)]";

  return (
    <div
      className={`${poppins.variable} ${inter.variable} min-h-screen`}
      style={{
        fontFamily: "var(--font-body), system-ui, sans-serif",
        color: C.body,
        backgroundColor: "#F3F4FC",
        backgroundImage: "url('/background.png')",
        backgroundSize: "100% 100%",
        backgroundRepeat: "no-repeat",
      }}
      onClick={(e) => {
        const r = document.createElement("div");
        r.className = "ab-ripple";
        r.style.left = `${e.clientX}px`;
        r.style.top = `${e.clientY}px`;
        document.body.appendChild(r);
        setTimeout(() => r.remove(), 700);
      }}
    >
      <style>{`
        .font-heading{font-family:var(--font-heading),system-ui,sans-serif;}
        #ab-scroll-bar{position:fixed;top:0;left:0;height:3px;z-index:9999;background:linear-gradient(90deg,#3B82F6,#8B7CF6,#60a5fa);transition:width .05s linear;}
        .ab-ripple{position:fixed;border-radius:50%;pointer-events:none;z-index:9996;border:2px solid rgba(59,130,246,.5);animation:ab-rout .6s ease-out forwards;}
        @keyframes ab-rout{0%{width:8px;height:8px;opacity:1;margin:-4px;}100%{width:60px;height:60px;opacity:0;margin:-30px;}}
        @keyframes heroUp{from{opacity:0;transform:translateY(28px);}to{opacity:1;transform:none;}}
        .hero-a{animation:heroUp .8s cubic-bezier(.22,1,.36,1) .05s both;}
        .hero-b{animation:heroUp .8s cubic-bezier(.22,1,.36,1) .2s both;}
        .hero-c{animation:heroUp .8s cubic-bezier(.22,1,.36,1) .35s both;}
        .hero-d{animation:heroUp .8s cubic-bezier(.22,1,.36,1) .5s both;}
        @keyframes pulse-dot{0%,100%{box-shadow:0 0 0 0 rgba(59,130,246,.5);}50%{box-shadow:0 0 0 5px rgba(59,130,246,0);}}
        .pulse-dot{animation:pulse-dot 1.8s ease-in-out infinite;}
        .magnetic{transition:transform .4s cubic-bezier(.22,1,.36,1);}
        .lift{transition:transform .3s cubic-bezier(.22,1,.36,1),box-shadow .3s ease,background .3s;}
        .lift:hover{transform:translateY(-6px);box-shadow:0 18px 36px rgba(88,96,160,.14);}
        .img-zoom{transition:transform .8s cubic-bezier(.22,1,.36,1);}
        .img-zoom:hover{transform:scale(1.04);}
        .tl-line{transition:height 1.4s cubic-bezier(.22,1,.36,1);}
        .tl-item{opacity:0;transform:translateX(-20px);transition:opacity .5s ease,transform .5s cubic-bezier(.22,1,.36,1);}
        .tl-item.on{opacity:1;transform:none;}
        .team-row{scrollbar-width:none;}
        .team-row::-webkit-scrollbar{display:none;}
        .team-photo{transition:transform .5s cubic-bezier(.22,1,.36,1),box-shadow .5s;}
        .team-card:hover .team-photo{transform:translateY(-6px);box-shadow:0 18px 40px rgba(88,96,160,.22);}
        @keyframes tIn{from{opacity:0;transform:translateY(14px);}to{opacity:1;transform:none;}}
        .t-in{animation:tIn .5s cubic-bezier(.22,1,.36,1) both;}
        @keyframes floatY{0%,100%{transform:translateY(0);}50%{transform:translateY(-8px);}}
        .float-y{animation:floatY 5s ease-in-out infinite;}
        .float-y.d2{animation-delay:1.2s;}
        .float-y.d3{animation-delay:2.4s;}
      `}</style>

      <div id="ab-scroll-bar" style={{ width: `${scrollProgress * 100}%` }} />

      {/* ── HERO + METRICS ─────────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div
          aria-hidden
          className="absolute inset-0"
          style={{
            backgroundImage: "url('/about_header_bg.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center top",
          }}
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-b from-transparent to-[#F3F4FC]" />

        <div className="relative max-w-[1180px] mx-auto px-6 md:px-10 pt-6 md:pt-8">
          <nav className="flex items-center gap-1.5 text-xs text-slate-500" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <span className="font-medium text-slate-800" aria-current="page">About Us</span>
          </nav>

          <div className="mt-8 grid md:grid-cols-[1fr_auto] gap-8 items-start">
            <div className="max-w-[560px]">
              <h1 className="hero-a font-heading font-semibold leading-[1.3] text-[32px] md:text-[44px]" style={{ color: C.heading }}>
                More Than a Team.
                <br />
                We&apos;re Your <span style={{ color: C.blue }}>Growth Partner.</span>
              </h1>
              <p className="hero-b mt-6 text-[15px] md:text-base leading-relaxed max-w-[440px]" style={{ color: "#2E3045" }}>
                We blend strategy creativity and technology to build digital ecosystems that drive measurable growth for global brands
              </p>
              <div className="hero-c mt-8 flex flex-wrap gap-4">
                <a
                  href="/case-studies"
                  className="magnetic inline-flex items-center rounded-md px-6 py-3 text-[15px] font-medium text-white shadow-[0_8px_20px_rgba(59,130,246,0.35)] hover:brightness-110"
                  style={{ background: C.blue }}
                >
                  View Case Studies
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="magnetic inline-flex items-center rounded-md px-6 py-3 text-[15px] font-medium bg-white shadow-[0_6px_18px_rgba(88,96,160,0.12)] hover:text-blue-600"
                  style={{ color: C.heading }}
                >
                  Contact With Us
                </a>
              </div>
            </div>

            <div className="hero-d flex md:flex-col gap-10 md:gap-12 md:pt-2 md:pr-0">
              {HERO_STATS.map((s) => (
                <div key={s.value}>
                  <p className="font-heading text-[26px] font-semibold leading-none text-[#1F2033]">{s.value}</p>
                  <p className="mt-1 text-[15px] leading-tight text-[#1F2033]">
                    {s.label[0]}
                    <br />
                    {s.label[1]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Metrics card */}
        <div className="relative max-w-[1180px] mx-auto px-6 md:px-10 pt-14 md:pt-24 pb-12">
          <div ref={metrics.ref} className={`${card} mx-auto max-w-[900px] px-6 md:px-10 pt-10 pb-8 bg-white/90 backdrop-blur`}>
            <div className="grid grid-cols-2 md:grid-cols-4">
              {METRICS.map((m, i) => (
                <div
                  key={m.label}
                  className={`text-center py-4 md:py-2 ${i < METRICS.length - 1 ? "md:border-r border-slate-200" : ""}`}
                  style={{
                    opacity: metrics.inView ? 1 : 0,
                    transform: metrics.inView ? "none" : "translateY(16px)",
                    transition: `all .6s cubic-bezier(.22,1,.36,1) ${i * 110}ms`,
                  }}
                >
                  <p className="font-heading text-[30px] md:text-[34px] font-semibold leading-none" style={{ color: "#23243A" }}>
                    <Counter s={m} start={metrics.inView} />
                  </p>
                  <p className="mt-4 mb-3 text-[14px]" style={{ color: C.muted }}>{m.label}</p>
                  <Stars rating={m.rating} />
                </div>
              ))}
            </div>
            <div className="flex justify-center mt-9">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic inline-flex rounded-md px-6 py-3 text-[15px] font-medium text-white shadow-[0_8px_20px_rgba(59,130,246,0.35)] hover:brightness-110"
                style={{ background: C.blue }}
              >
                Get Your Custom Strategy
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHO WE ARE (new) ─────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-12">
        <Reveal>
          <div className={`${card} p-6 md:p-10 grid md:grid-cols-[1.15fr_1fr] gap-10 items-center`}>
            <div>
              <Eyebrow>Who We Are</Eyebrow>
              <h2 className="font-heading mt-4 text-[28px] md:text-[34px] font-semibold leading-[1.35]" style={{ color: C.heading }}>
                Technology That Solves Problems.
                <br />
                Partnerships That Create <span style={{ color: C.blue }}>Progress.</span>
              </h2>
              {WHO_WE_ARE.map((t) => (
                <p key={t.slice(0, 20)} className="mt-4 text-[15px] leading-relaxed" style={{ color: C.body }}>{t}</p>
              ))}
            </div>

            {/* Light illustration in the page's blue palette */}
            <div aria-hidden className="relative h-[260px] md:h-[340px]">
              <div className="absolute inset-[8%] rounded-full" style={{ background: "radial-gradient(closest-side, rgba(147,197,253,.45), rgba(243,244,252,0))" }} />
              <div className="float-y absolute left-[6%] top-[30%] w-[52%] rounded-2xl bg-white shadow-[0_18px_40px_rgba(88,96,160,0.16)] p-4">
                <div className="h-2 w-16 rounded bg-blue-100" />
                <div className="mt-3 grid grid-cols-[1fr_2fr] gap-3">
                  <div className="h-14 rounded-lg bg-[#F1F5FF]" />
                  <div className="space-y-2">
                    <div className="h-2 rounded bg-slate-100" />
                    <div className="h-2 w-4/5 rounded bg-slate-100" />
                    <div className="h-2 w-3/5 rounded bg-slate-100" />
                  </div>
                </div>
              </div>
              <div className="float-y d2 absolute left-[38%] top-[6%] w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-[0_12px_30px_rgba(59,130,246,0.35)]" style={{ background: C.blue }}>
                <Code size={24} />
              </div>
              <div className="float-y d3 absolute right-[4%] top-[42%] w-[38%] rounded-2xl bg-white shadow-[0_18px_40px_rgba(88,96,160,0.16)] p-4">
                <div className="flex items-end gap-1.5 h-16">
                  {[35, 55, 45, 75, 95].map((h) => (
                    <div key={h} className="flex-1 rounded-t" style={{ height: `${h}%`, background: h > 70 ? C.blue : "#C9D8F5" }} />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── MISSION ───────────────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-12">
        <Reveal>
          <div className={`${card} p-6 md:p-6 grid md:grid-cols-2 gap-8 items-center`}>
            <div className="md:pl-4">
              <Eyebrow>Our Mission</Eyebrow>
              <h2 className="font-heading mt-4 text-[28px] md:text-[34px] font-semibold leading-[1.35]" style={{ color: C.heading }}>
                We Build Digital Solutions
                <br />
                That Create Real Impact
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed max-w-[440px]" style={{ color: C.body }}>
                Our mission is simple - empower businesses with data - driven strategies, innovative designs and Flawless execution.
              </p>
              <div className="mt-8 grid sm:grid-cols-3 gap-4">
                {PILLARS.map((p) => (
                  <div key={p.title} className="flex items-start gap-2.5">
                    <p.icon size={26} strokeWidth={1.4} className="shrink-0 mt-0.5" style={{ color: C.blue }} />
                    <div>
                      <p className="text-[14px] font-semibold" style={{ color: C.heading }}>{p.title}</p>
                      <p className="text-[12px] leading-snug" style={{ color: C.blueDark }}>{p.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden aspect-[16/9] md:aspect-auto md:h-[300px] bg-slate-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/mask_group.png" alt="Our office workspace" className="img-zoom w-full h-full object-cover" />
            </div>
          </div>
        </Reveal>

        {/* Vision (new) */}
        <Reveal delay={100} className="mt-8">
          <div className={`${card} p-6 md:p-8 grid sm:grid-cols-[auto_1fr] gap-5 items-start`}>
            <span className="w-12 h-12 rounded-xl bg-[#F1F5FF] flex items-center justify-center">
              <Eye size={24} strokeWidth={1.5} style={{ color: C.blue }} />
            </span>
            <div>
              <Eyebrow>Our Vision</Eyebrow>
              <h3 className="font-heading mt-3 text-[20px] md:text-[22px] font-semibold leading-snug" style={{ color: C.heading }}>{VISION.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed max-w-[720px]" style={{ color: C.body }}>{VISION.text}</p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── JOURNEY + VALUES ─────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-20 grid lg:grid-cols-2 gap-8 items-stretch">
        <Reveal className="h-full">
          <div ref={journey.ref} className={`${card} p-6 md:p-8 h-full`}>
            <Eyebrow>Our Journey</Eyebrow>
            <div className="relative mt-7">
              {/* line */}
              <div className="absolute left-[17px] top-3 bottom-10 w-[3px] rounded bg-blue-100 overflow-hidden">
                <div className="tl-line w-full rounded" style={{ height: journey.inView ? "100%" : "0%", background: C.blue }} />
              </div>
              <div className="space-y-6">
                {JOURNEY.map((j, i) => (
                  <div
                    key={j.year}
                    className={`tl-item ${journey.inView ? "on" : ""} grid grid-cols-[36px_1fr] sm:grid-cols-[36px_56px_1fr] gap-x-3 gap-y-1 sm:gap-3 items-start`}
                    style={{ transitionDelay: `${300 + i * 250}ms` }}
                  >
                    <span
                      className="relative z-10 w-9 h-9 rounded-full flex items-center justify-center text-white ring-4 ring-blue-100"
                      style={{ background: C.blue }}
                    >
                      <j.icon size={16} />
                    </span>
                    <p className="font-heading pt-1.5 text-[15px] font-semibold" style={{ color: "#1F2033" }}>{j.year}</p>
                    <div className="col-start-2 sm:col-start-auto">
                      <p className="text-[15px] font-semibold" style={{ color: "#1F2033" }}>{j.title}</p>
                      <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#2E3045]">{j.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120} className="h-full">
          <div className={`${card} p-6 md:p-8 h-full`}>
            <Eyebrow>Our Values</Eyebrow>
            <div className="mt-7 grid sm:grid-cols-2 gap-5">
              {VALUES.map((v) => (
                <div key={v.title} className="lift rounded-xl p-5 flex gap-3 bg-[#F1F5FF]">
                  <v.icon size={26} strokeWidth={1.4} className="shrink-0" style={{ color: C.blue }} />
                  <div>
                    <p className="text-[15px] font-semibold" style={{ color: C.heading }}>{v.title}</p>
                    <p className="mt-1 text-[12.5px] leading-snug" style={{ color: C.muted }}>{VALUE_TEXT}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── CAPABILITIES (new) ───────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-20">
        <Reveal className="grid md:grid-cols-2 gap-6 items-end">
          <div>
            <Eyebrow>What We Bring to the Table</Eyebrow>
            <h2 className="font-heading mt-3 text-[28px] md:text-[34px] font-semibold leading-[1.3]" style={{ color: C.heading }}>
              From Business Challenges to <span style={{ color: C.blue }}>Digital Solutions.</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed" style={{ color: C.body }}>
            Our capabilities span the complete digital lifecycle — from identifying opportunities and shaping ideas to engineering, launching and continuously improving digital solutions.
          </p>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CAPABILITIES.map((c, i) => (
            <Reveal key={c.title} delay={i * 70} className="h-full">
              <Link href={c.href} className={`lift group ${card} p-6 h-full flex flex-col`}>
                <div className="flex items-center justify-between">
                  <span className="w-11 h-11 rounded-xl bg-[#F1F5FF] flex items-center justify-center">
                    <c.icon size={22} strokeWidth={1.5} style={{ color: C.blue }} />
                  </span>
                  <span className="font-heading text-[13px] font-semibold text-slate-300">{c.no}</span>
                </div>
                <p className="font-heading mt-5 text-[16px] font-semibold" style={{ color: C.heading }}>{c.title}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed flex-1" style={{ color: C.muted }}>{c.text}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-medium transition-all group-hover:gap-2" style={{ color: C.blue }}>
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── HOW WE WORK (new) ────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-20">
        <Reveal className="max-w-[640px]">
          <Eyebrow>Our Approach</Eyebrow>
          <h2 className="font-heading mt-3 text-[28px] md:text-[34px] font-semibold leading-[1.3]" style={{ color: C.heading }}>
            Think Strategically. Build Thoughtfully. <span style={{ color: C.blue }}>Grow Continuously.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed" style={{ color: C.body }}>
            Every engagement begins with understanding the business behind the brief. We combine strategic thinking, collaborative design and disciplined engineering to move from ideas to working solutions.
          </p>
        </Reveal>

        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {APPROACH.map((a, i) => (
            <Reveal key={a.title} delay={i * 90} className="relative h-full">
              <div className={`lift ${card} p-6 h-full`}>
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-full flex items-center justify-center text-white ring-4 ring-blue-100" style={{ background: C.blue }}>
                    <a.icon size={18} />
                  </span>
                  <span className="font-heading text-[13px] font-semibold" style={{ color: C.muted }}>Step {i + 1}</span>
                </div>
                <p className="font-heading mt-5 text-[16px] font-semibold" style={{ color: C.heading }}>{a.title}</p>
                <p className="mt-2 text-[13.5px] leading-relaxed" style={{ color: C.muted }}>{a.text}</p>
              </div>
              {i < APPROACH.length - 1 && (
                <ChevronRight aria-hidden size={20} className="hidden lg:block absolute top-1/2 -right-[17px] -translate-y-1/2 z-10" style={{ color: C.blue }} />
              )}
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mt-8 text-center text-[14px]" style={{ color: C.body }}>
            We can engage at any stage — from early discovery to engineering an already-defined requirement.
          </p>
        </Reveal>
      </section>

      {/* ── OUR EXPERIENCE (new, qualitative) ────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-20">
        <Reveal>
          <div className={`${card} p-6 md:p-10 grid lg:grid-cols-[1fr_1.3fr] gap-10`}>
            <div className="lg:border-r lg:border-slate-200 lg:pr-10">
              <Eyebrow>Our Experience</Eyebrow>
              <h2 className="font-heading mt-3 text-[26px] md:text-[30px] font-semibold leading-[1.3]" style={{ color: C.heading }}>
                Built on Experience. <span style={{ color: C.blue }}>Designed for What Comes Next.</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed" style={{ color: C.body }}>
                Our experience comes from working with businesses at different stages of digital maturity — helping them establish their digital presence, build custom platforms, modernise operations and develop new technology capabilities.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: C.body }}>
                We bring together business understanding, multidisciplinary expertise and flexible delivery capabilities to solve challenges across the digital lifecycle.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7 content-center">
              {EXPERIENCE.map((e) => (
                <div key={e.title} className="flex gap-3">
                  <e.icon size={26} strokeWidth={1.4} className="shrink-0 mt-0.5" style={{ color: C.blue }} />
                  <div>
                    <p className="text-[15px] font-semibold" style={{ color: C.heading }}>{e.title}</p>
                    <p className="mt-1 text-[13px] leading-relaxed" style={{ color: C.muted }}>{e.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── TEAM MODEL (new) ─────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-16">
        <Reveal>
          <div className={`${card} p-6 md:p-10 grid lg:grid-cols-2 gap-10 items-center`}>
            <div>
              <Eyebrow>How We&apos;re Structured</Eyebrow>
              <h2 className="font-heading mt-3 text-[26px] md:text-[30px] font-semibold leading-[1.3]" style={{ color: C.heading }}>
                An In-House Core. Extended Expertise. <span style={{ color: C.blue }}>Flexible Delivery.</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed" style={{ color: C.body }}>
                SM Solutions operates through an in-house team supported by specialist resources and trusted partners. This flexible delivery model allows us to assemble multidisciplinary teams around the specific requirements of each engagement — bringing together the right expertise across strategy, design, engineering and technology.
              </p>
              <p className="mt-3 text-[15px] leading-relaxed" style={{ color: C.body }}>
                Our team remains aligned throughout official working hours through structured communication, collaboration tools, regular coordination and work tracking.
              </p>
            </div>

            {/* Delivery-model diagram */}
            <div aria-label="Delivery model: in-house core team, specialist resources and trusted partners form deployable multidisciplinary teams">
              <div className="flex items-center gap-4 sm:gap-6">
                <div className="flex-1 space-y-4">
                  {TEAM_MODEL.map((n) => (
                    <div key={n.title} className="flex items-center gap-3 rounded-full bg-[#F1F5FF] pl-2 pr-4 py-2">
                      <span className="w-9 h-9 shrink-0 rounded-full flex items-center justify-center text-white" style={{ background: C.blue }}>
                        <n.icon size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13.5px] font-semibold" style={{ color: C.heading }}>{n.title}</span>
                        <span className="block text-[11.5px]" style={{ color: C.muted }}>{n.sub}</span>
                      </span>
                    </div>
                  ))}
                </div>
                <ChevronRight aria-hidden size={22} className="shrink-0" style={{ color: C.blue }} />
                <div className="pulse-dot shrink-0 w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white ring-8 ring-blue-50 shadow-[0_12px_30px_rgba(88,96,160,0.18)] flex items-center justify-center text-center">
                  <span className="font-heading text-[14px] font-semibold leading-tight" style={{ color: C.heading }}>SM<br />Solutions</span>
                </div>
              </div>
              <div className="mt-6 flex items-center justify-center gap-3 rounded-full border border-blue-100 bg-white px-5 py-3 shadow-[0_6px_18px_rgba(88,96,160,0.08)]">
                <Users size={18} style={{ color: C.blue }} />
                <span className="text-[13.5px] font-semibold" style={{ color: C.heading }}>Deployable Multidisciplinary Teams</span>
                <span className="hidden sm:inline text-[12px]" style={{ color: C.muted }}>— shaped to your scope and scale</span>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── TEAM ──────────────────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-20">
        <Reveal className="text-center">
          <Eyebrow center>Meet the Team</Eyebrow>
          <h2 className="font-heading mt-3 text-[28px] md:text-[34px] font-semibold" style={{ color: C.heading }}>
            The People Behind <span style={{ color: C.blue }}>Your Growth</span>
          </h2>
        </Reveal>

        <div ref={teamRef} className="team-row mt-10 flex gap-6 overflow-x-auto snap-x snap-mandatory">
          {TEAM.map((m, i) => (
            <Reveal key={m.name} delay={i * 90} className="team-card snap-start shrink-0 w-[70%] sm:w-[42%] md:w-[30%] lg:w-[calc((100%-96px)/5)] text-center">
              <div className="team-photo mx-auto w-full max-w-[200px] aspect-square rounded-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={m.photo} alt={m.name} className="w-full h-full object-cover" />
              </div>
              <p className="font-heading mt-5 text-[17px] font-semibold" style={{ color: C.heading }}>{m.name}</p>
              <p className="mt-1 text-[14px]" style={{ color: C.blue }}>{m.role}</p>
              <p className="mt-3 text-[14px] leading-relaxed" style={{ color: C.muted }}>{m.bio}</p>
              <div className="mt-4 flex justify-center gap-4">
                <SocialIcon d={ICONS.facebook} label={`${m.name} on Facebook`} />
                <SocialIcon d={ICONS.github} label={`${m.name} on GitHub`} />
                <SocialIcon d={ICONS.linkedin} label={`${m.name} on LinkedIn`} />
              </div>
            </Reveal>
          ))}
        </div>

        {/* slider indicator */}
        <div className="relative mx-auto mt-10 h-[3px] w-[120px] rounded bg-slate-200">
          <div
            className="absolute top-0 h-full rounded transition-all duration-300"
            style={{ background: C.blue, left: `${teamProgress.left * 100}%`, width: `${Math.max(teamProgress.width, 0.2) * 100}%` }}
          />
        </div>
      </section>

      {/* ── CLIENTS & PARTNERS (new teaser) ──────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-20">
        <Reveal className="text-center max-w-[680px] mx-auto">
          <Eyebrow center>Trusted Relationships</Eyebrow>
          <h2 className="font-heading mt-3 text-[28px] md:text-[34px] font-semibold leading-[1.3]" style={{ color: C.heading }}>
            Built on Partnerships. <span style={{ color: C.blue }}>Strengthened Through Delivery.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed" style={{ color: C.body }}>
            Over the years, we&apos;ve had the opportunity to work with businesses across industries, helping them address digital challenges, build new capabilities and move their ideas forward.
          </p>
        </Reveal>
        <Reveal delay={100}>
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {CLIENT_LOGOS.map((b) => (
              <div key={b.name} className={`lift ${card} h-24 flex items-center justify-center px-6`}>
                <SafeImg src={b.logo} alt={b.name} title={b.name} className={`${b.size} w-auto max-w-[140px] object-contain`} />
              </div>
            ))}
          </div>
          <div className="mt-8 flex justify-center">
            <Link href="/clients" className="inline-flex items-center gap-1.5 text-[15px] font-medium transition-all hover:gap-2.5" style={{ color: C.blue }}>
              Explore Our Clientele <ArrowRight size={16} />
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-24">
        <Reveal className="text-center">
          <h2 className="font-heading text-[28px] md:text-[34px] font-semibold" style={{ color: C.heading }}>
            Trusted by <span style={{ color: C.blue }}>Clients</span>
          </h2>
        </Reveal>

        <div key={tPage} className="mt-12 grid md:grid-cols-3 gap-8 max-w-[900px] mx-auto">
          {TESTIMONIALS.slice(tPage * 3, tPage * 3 + 3).map((t, i) => (
            <div key={t.name} className={`t-in lift ${card} p-6 pb-8`} style={{ animationDelay: `${i * 90}ms` }}>
              <div className="flex">
                <Stars rating={5} color={C.red} off="#F5C2C3" size={14} />
              </div>
              <p className="mt-6 text-[14px] leading-relaxed" style={{ color: C.muted }}>{t.text}</p>
              <p className="mt-8 text-[13px] font-semibold text-[#1F2033]">{t.name}</p>
              <p className="text-[10px] text-slate-400">{t.city}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-3">
          {Array.from({ length: pages }).map((_, i) => (
            <button
              key={i}
              type="button"
              aria-label={`Show testimonials page ${i + 1}`}
              onClick={() => setTPage(i)}
              className="h-[3px] w-14 rounded transition-colors"
              style={{ background: i === tPage ? C.blue : "#D9DEEA" }}
            />
          ))}
        </div>
      </section>

      {/* ── LOCATION (new) ───────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-12">
        <Reveal>
          <div className={`${card} p-6 md:p-8 grid md:grid-cols-[auto_1fr] gap-5 items-start`}>
            <span className="w-12 h-12 rounded-xl bg-[#F1F5FF] flex items-center justify-center">
              <MapPin size={24} strokeWidth={1.5} style={{ color: C.blue }} />
            </span>
            <div>
              <h2 className="font-heading text-[22px] md:text-[24px] font-semibold" style={{ color: C.heading }}>
                India-Based. <span style={{ color: C.blue }}>Globally Connected.</span>
              </h2>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: C.body }}>
                SM Solutions operates from India, working with businesses across markets through a flexible delivery model that combines in-house expertise, specialist resources and collaborative partnerships.
              </p>
              <p className="mt-2 text-[15px] leading-relaxed" style={{ color: C.body }}>
                We work across geographies, adapting our approach to the needs of each client, project and business environment.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── FINAL CTA (new) ──────────────────────────────────────────────── */}
      <section className="max-w-[1180px] mx-auto px-6 md:px-10 pb-24">
        <Reveal>
          <div
            className="relative overflow-hidden rounded-[24px] px-6 py-10 md:px-12 md:py-12 grid md:grid-cols-[1.4fr_auto] gap-8 items-center shadow-[0_20px_50px_rgba(59,130,246,0.30)]"
            style={{ background: "linear-gradient(120deg, #2F6FE4 0%, #3B82F6 55%, #60A5FA 100%)" }}
          >
            <div aria-hidden className="absolute -right-20 -top-24 w-72 h-72 rounded-full bg-white/10" />
            <div className="relative">
              <h2 className="font-heading text-[26px] md:text-[32px] font-semibold text-white leading-tight">Let&apos;s Build What&apos;s Next, Together.</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-blue-50 max-w-[560px]">
                Whether you&apos;re starting with an idea, solving a complex business challenge or looking to evolve an existing digital platform, we&apos;re ready to explore what&apos;s possible.
              </p>
            </div>
            <div className="relative flex flex-wrap gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic inline-flex items-center gap-2 rounded-md bg-white px-6 py-3 text-[15px] font-medium hover:brightness-95"
                style={{ color: C.blueDark }}
              >
                Book a Strategy Call <ArrowRight size={16} />
              </a>
              <Link
                href="/portfolio"
                className="magnetic inline-flex items-center gap-2 rounded-md border border-white/70 px-6 py-3 text-[15px] font-medium text-white hover:bg-white/10"
              >
                Explore Our Work <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}