"use client";
// app/clients/page.tsx
import { useEffect, useMemo, useRef, useState } from "react";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ArrowRight } from "lucide-react";

const jakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "600", "700", "800"],
    display: "swap",
});

// ─── Content ─────────────────────────────────────────────────────────────────
type Industry =
    | "Consumer & FMCG"
    | "Real Estate"
    | "Healthcare"
    | "Manufacturing"
    | "Education"
    | "Technology"
    | "Other Industries";

const filters: ("All Clients" | Industry)[] = [
    "All Clients",
    "Consumer & FMCG",
    "Real Estate",
    "Healthcare",
    "Manufacturing",
    "Education",
    "Technology",
    "Other Industries",
];

type Client = { name: string; logo: string; industry: Industry; tall?: boolean };

// Logos live in /public/clients/logos/
const L = (file: string) => `/clients/logos/${file}.png`;

const clients: Client[] = [
    { name: "Groupe SEB", logo: L("groupe-seb"), industry: "Consumer & FMCG", tall: true },
    { name: "Tefal", logo: L("tefal"), industry: "Consumer & FMCG" },
    { name: "IGCC", logo: L("igcc"), industry: "Other Industries" },
    { name: "Maharaja Whiteline", logo: L("maharaja"), industry: "Consumer & FMCG" },
    { name: "Del Monte", logo: L("delmonte"), industry: "Consumer & FMCG", tall: true },
    { name: "Ayana Properties", logo: L("ayana"), industry: "Real Estate" },
    { name: "Airtel", logo: L("airtel"), industry: "Technology" },
    { name: "Medhavi Skills University", logo: L("medhavi"), industry: "Education" },
    { name: "Nitya Bajaj", logo: L("nitya-bajaj"), industry: "Other Industries", tall: true },
    { name: "IEM Robotics", logo: L("iem-robotics"), industry: "Manufacturing" },
    { name: "HYT Engineering", logo: L("hyt"), industry: "Manufacturing", tall: true },
    { name: "Bellavita", logo: L("bellavita"), industry: "Consumer & FMCG" },
    { name: "Centre for Responsible Business", logo: L("crb"), industry: "Other Industries", tall: true },
    { name: "Learner Circles", logo: L("learner-circles"), industry: "Education" },
    { name: "Osmosis", logo: L("osmosis"), industry: "Technology" },
    { name: "Tata Innoverse", logo: L("tata-innoverse"), industry: "Technology" },
    { name: "Breathe Easy", logo: L("breathe-easy"), industry: "Healthcare", tall: true },
    { name: "HyLyt", logo: L("hylyt"), industry: "Technology", tall: true },
    { name: "Mockiwiki", logo: L("mockiwiki"), industry: "Technology", tall: true },
    { name: "The Pink Collar", logo: L("pink-collar"), industry: "Consumer & FMCG", tall: true },
    { name: "Protean", logo: L("protean"), industry: "Technology", tall: true },
    { name: "Buoyant Performing Arts Studio", logo: L("buoyant"), industry: "Education", tall: true },
    { name: "Good Health Store", logo: L("good-health"), industry: "Healthcare", tall: true },
    { name: "You n Me Travel", logo: L("you-n-me-travel"), industry: "Other Industries", tall: true },
    { name: "Hi Tech Audio System", logo: L("hitech-audio"), industry: "Manufacturing" },
    { name: "Poshan Mantra", logo: L("poshan-mantra"), industry: "Healthcare" },
    { name: "Centum Learning", logo: L("centum-learning"), industry: "Education" },
    { name: "E-Tex", logo: L("etex"), industry: "Manufacturing" },
    { name: "Batras Mart", logo: L("batras-mart"), industry: "Consumer & FMCG", tall: true },
    { name: "Fashion Gallery", logo: L("fashion-gallery"), industry: "Consumer & FMCG", tall: true },
    { name: "Hari Darshan", logo: L("hari-darshan"), industry: "Consumer & FMCG" },
    { name: "Elite Global", logo: L("elite-global"), industry: "Real Estate" },
    // ── New in your logo pack (not in the design) ──
    { name: "Omkara Guruji", logo: L("omkara-guruji"), industry: "Other Industries" },
    { name: "Chitravali", logo: L("chitravali"), industry: "Other Industries" },
    { name: "Zavers", logo: L("zevers"), industry: "Consumer & FMCG" },
];

// Logos in the strip under the hero (heights tuned for visual balance)
const featured = [
    { name: "Groupe SEB", logo: L("groupe-seb"), size: "h-12 md:h-14" },
    { name: "Tefal", logo: L("tefal"), size: "h-7 md:h-8" },
    { name: "Del Monte", logo: L("delmonte"), size: "h-12 md:h-14" },
    { name: "Ayana Properties", logo: L("ayana"), size: "h-9 md:h-10" },
    { name: "Airtel", logo: L("airtel"), size: "h-8 md:h-9" },
    { name: "Maharaja Whiteline", logo: L("maharaja"), size: "h-9 md:h-10" },
];

// ─── Hero globe: live logo cards over the banner ─────────────────────────────
// Each slot sits where a card was in the original banner and cycles through its logos.
// Positions are % of the banner (1709 × 920) so they scale with the image.
const HERO_SLOTS = [
    { left: 11.64, top: 19.89, width: 24.69, height: 21.3, logos: ["tefal", "groupe-seb", "bellavita", "maharaja"] },
    { left: 13.93, top: 52.5, width: 23.64, height: 22.93, logos: ["delmonte", "osmosis", "crb", "iem-robotics"] },
    { left: 63.96, top: 19.89, width: 24.75, height: 21.52, logos: ["ayana", "igcc", "hari-darshan", "pink-collar"] },
    { left: 62.2, top: 52.5, width: 25.04, height: 22.5, logos: ["airtel", "batras-mart", "fashion-gallery", "tata-innoverse"] },
];
// Glowing points on the orbit lines (% of banner)
const ORBIT_DOTS = [
    [35.33, 10.4], [77.35, 13.47], [18.58, 43.61], [59.89, 30.95], [12.69, 64.92], [82.01, 51.28], [57.88, 73.38], [31.67, 84.94],
    [74.9, 59.72], [67.9, 65.43],
];
const CYCLE_MS = 3200;

// Data-flow paths between the cards and the globe (banner pixel space 1709 × 920)
const FLOW_PATHS = [
    { d: "M621,285 Q700,268 772,332", reverse: false },
    { d: "M642,585 Q705,604 762,558", reverse: true },
    { d: "M1093,285 Q1010,268 936,332", reverse: true },
    { d: "M1063,585 Q1000,604 944,558", reverse: false },
];
// Twinkling sparkles in the empty space around the globe
const SPARKLES: [number, number, number][] = [
    [120, 118, 1], [700, 52, 0.8], [1065, 70, 1.1], [1615, 300, 0.9], [1570, 770, 1],
    [150, 830, 0.8], [990, 862, 0.7], [452, 432, 0.7], [1262, 432, 0.8], [62, 430, 0.9], [1660, 560, 0.7],
];
const STAR = "M0,-10 L2.4,-2.4 L10,0 L2.4,2.4 L0,10 L-2.4,2.4 L-10,0 L-2.4,-2.4Z";

function HeroGlobe() {
    const [tick, setTick] = useState(0);
    const [reduced, setReduced] = useState(false);
    const tiltRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const r = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        setReduced(r);
        if (r) return;
        const t = setInterval(() => setTick((n) => n + 1), CYCLE_MS / 4);
        return () => clearInterval(t);
    }, []);

    // Mouse parallax: writes --mx / --my (-1…1) straight to CSS, no re-render
    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
        if (reduced || e.pointerType !== "mouse" || !tiltRef.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        tiltRef.current.style.setProperty("--mx", (((e.clientX - r.left) / r.width) * 2 - 1).toFixed(3));
        tiltRef.current.style.setProperty("--my", (((e.clientY - r.top) / r.height) * 2 - 1).toFixed(3));
    };
    const onLeave = () => {
        tiltRef.current?.style.setProperty("--mx", "0");
        tiltRef.current?.style.setProperty("--my", "0");
    };

    return (
        <div
            className="float-card relative z-10 w-full md:w-[112%] max-w-none"
            onPointerMove={onMove}
            onPointerLeave={onLeave}
        >
            <div ref={tiltRef} className="hero-tilt relative">
                {/* Banner (globe + orbits) — sits in normal flow so it defines the box;
                    every overlay below is positioned in % of this exact image */}
                <SafeImg
                    src="/clients/hero-globe-bg.png"
                    alt=""
                    aria-hidden
                    className="relative block w-full h-auto select-none"
                    draggable={false}
                />

                {/* Effects layer: globe sheen, ripple, base glow, data flows, sparkles */}
                {!reduced && (
                    <svg aria-hidden viewBox="0 0 1709 920" preserveAspectRatio="none" className="hero-fx absolute inset-0 w-full h-full pointer-events-none">
                        <defs>
                            <clipPath id="hg-globe"><circle cx="852" cy="452" r="393" /></clipPath>
                            <linearGradient id="hg-sheen" x1="0" x2="1">
                                <stop offset="0" stopColor="#fff" stopOpacity="0" />
                                <stop offset=".5" stopColor="#fff" stopOpacity=".55" />
                                <stop offset="1" stopColor="#fff" stopOpacity="0" />
                            </linearGradient>
                            <radialGradient id="hg-base">
                                <stop offset="0" stopColor="#60a5fa" stopOpacity=".7" />
                                <stop offset="1" stopColor="#60a5fa" stopOpacity="0" />
                            </radialGradient>
                            <linearGradient id="hg-flow" x1="0" x2="1">
                                <stop offset="0" stopColor="#3b82f6" />
                                <stop offset="1" stopColor="#a855f7" />
                            </linearGradient>
                            {FLOW_PATHS.map((f, i) => <path key={i} id={`hg-p${i}`} d={f.d} />)}
                        </defs>

                        {/* glow pool under the globe */}
                        <ellipse cx="852" cy="848" rx="250" ry="28" fill="url(#hg-base)">
                            <animate attributeName="opacity" values=".35;.8;.35" dur="4s" repeatCount="indefinite" />
                        </ellipse>

                        {/* light sweeping across the globe */}
                        <g clipPath="url(#hg-globe)">
                            <rect x="-260" y="40" width="260" height="840" fill="url(#hg-sheen)" transform="skewX(-18)">
                                <animateTransform attributeName="transform" type="translate" values="300 0; 1500 0" dur="7s" repeatCount="indefinite" additive="sum" />
                            </rect>
                        </g>

                        {/* soft ripple expanding from the globe edge */}
                        {[0, 2].map((delay) => (
                            <circle key={delay} cx="852" cy="452" r="395" fill="none" stroke="#93c5fd" strokeWidth="2">
                                <animate attributeName="r" values="395;445" dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
                                <animate attributeName="opacity" values=".6;0" dur="4s" begin={`${delay}s`} repeatCount="indefinite" />
                            </circle>
                        ))}

                        {/* data flowing between cards and globe */}
                        {FLOW_PATHS.map((f, i) => (
                            <g key={i}>
                                <use href={`#hg-p${i}`} fill="none" stroke="url(#hg-flow)" strokeWidth="2" strokeOpacity=".35" strokeDasharray="5 7">
                                    <animate attributeName="stroke-dashoffset" values={f.reverse ? "0;24" : "24;0"} dur="1.2s" repeatCount="indefinite" />
                                </use>
                                {[0, 1.1].map((d) => (
                                    <g key={d}>
                                        <circle r="11" fill="#a855f7" opacity=".18" />
                                        <circle r="5" fill="#8b5cf6" />
                                        <animateMotion dur="2.2s" begin={`${i * 0.35 + d}s`} repeatCount="indefinite" keyPoints={f.reverse ? "1;0" : "0;1"} keyTimes="0;1" calcMode="linear">
                                            <mpath href={`#hg-p${i}`} />
                                        </animateMotion>
                                    </g>
                                ))}
                            </g>
                        ))}

                        {/* sparkles */}
                        {SPARKLES.map(([x, y, sc], i) => (
                            <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}>
                                <path d={STAR} fill={i % 2 ? "#a855f7" : "#60a5fa"} opacity="0">
                                    <animate attributeName="opacity" values="0;.9;0" dur="2.8s" begin={`${(i * 0.45) % 2.8}s`} repeatCount="indefinite" />
                                    <animateTransform attributeName="transform" type="scale" values=".3;1.1;.3" dur="2.8s" begin={`${(i * 0.45) % 2.8}s`} repeatCount="indefinite" />
                                </path>
                            </g>
                        ))}
                    </svg>
                )}

                {ORBIT_DOTS.map(([x, y], i) => (
                    <span
                        key={i}
                        aria-hidden
                        className="orbit-ping absolute w-[1.4%] aspect-square rounded-full"
                        style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${(i % 4) * 0.6}s` }}
                    />
                ))}

                {/* Logo cards (move a little more than the banner = depth) */}
                <div className="hero-cards absolute inset-0">
                    {HERO_SLOTS.map((slot, si) => {
                        // slots change one after another (staggered by a quarter cycle)
                        const active = Math.floor((tick + 3 - si) / 4) % slot.logos.length;
                        const activeClient = clients.find((c) => c.logo === L(slot.logos[active]));
                        return (
                            // Anchor: fixed centre point + height; the card's width follows the logo
                            <div
                                key={si}
                                className="absolute flex items-center justify-center"
                                style={{
                                    left: `${slot.left + slot.width / 2}%`,
                                    top: `${slot.top + slot.height / 2}%`,
                                    height: `${slot.height}%`,
                                    width: 0,
                                }}
                            >
                                <div
                                    className="hero-logo-card relative shrink-0 h-full inline-flex items-center justify-center overflow-hidden rounded-2xl bg-white/95 backdrop-blur border border-white shadow-[0_14px_34px_rgba(99,102,241,0.16)] px-[clamp(10px,1.4vw,22px)]"
                                    style={{ animationDelay: `${si * 0.7}s` }}
                                >
                                    {slot.logos.map((logo, li) => {
                                        const tall = clients.find((c) => c.logo === L(logo))?.tall;
                                        const isActive = li === active;
                                        return (
                                            <SafeImg
                                                key={logo}
                                                src={L(logo)}
                                                alt={isActive ? `${activeClient?.name ?? logo} logo` : ""}
                                                aria-hidden={!isActive}
                                                className={`${isActive ? "relative" : "absolute inset-0 m-auto"} w-auto max-w-none object-contain transition-[opacity,transform,filter] duration-700 ease-out`}
                                                style={{
                                                    height: tall ? "72%" : "46%",
                                                    opacity: isActive ? 1 : 0,
                                                    filter: isActive ? "blur(0)" : "blur(6px)",
                                                    transform: isActive ? "translateY(0) scale(1)" : "translateY(12%) scale(.9)",
                                                }}
                                            />
                                        );
                                    })}
                                    {/* shine sweep each time the logo changes */}
                                    {!reduced && <span key={`shine-${active}`} aria-hidden className="card-shine" />}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

// Image that hides itself if the file is missing
function SafeImg(props: React.ImgHTMLAttributes<HTMLImageElement>) {
    const [failed, setFailed] = useState(false);
    if (failed) return null;
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...props} onError={() => setFailed(true)} />;
}

export default function ClientsPage() {
    const [scrollY, setScrollY] = useState(0);
    const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All Clients");

    const visibleClients = useMemo(
        () => (activeFilter === "All Clients" ? clients : clients.filter((c) => c.industry === activeFilter)),
        [activeFilter]
    );

    // ─── Magnetic buttons ─────────────────────────────────────────────────────
    useEffect(() => {
        const magneticEls = document.querySelectorAll(".magnetic");
        const handleMouseMove = (e: Event) => {
            const mouseEvent = e as MouseEvent;
            const btn = mouseEvent.currentTarget as HTMLElement;
            const rect = btn.getBoundingClientRect();
            const distX = mouseEvent.clientX - (rect.left + rect.width / 2);
            const distY = mouseEvent.clientY - (rect.top + rect.height / 2);
            btn.style.transform = `translate(${distX * 0.3}px, ${distY * 0.3}px) scale(1.04)`;
            btn.style.transition = "transform 0.15s cubic-bezier(.22,1,.36,1)";
        };
        const handleMouseLeave = (e: Event) => {
            const btn = e.currentTarget as HTMLElement;
            btn.style.transform = "translate(0px, 0px) scale(1)";
            btn.style.transition = "transform 0.45s cubic-bezier(.22,1,.36,1)";
        };
        magneticEls.forEach((el) => {
            el.addEventListener("mousemove", handleMouseMove);
            el.addEventListener("mouseleave", handleMouseLeave);
        });
        return () => {
            magneticEls.forEach((el) => {
                el.removeEventListener("mousemove", handleMouseMove);
                el.removeEventListener("mouseleave", handleMouseLeave);
            });
        };
    }, []);

    // ─── Scroll progress ──────────────────────────────────────────────────────
    useEffect(() => {
        const onScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // ─── Reveal on scroll ─────────────────────────────────────────────────────
    useEffect(() => {
        const els = document.querySelectorAll(".reveal");
        const obs = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("revealed");
                        obs.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
        );
        els.forEach((el) => obs.observe(el));
        return () => obs.disconnect();
    }, []);

    const scrollProgress =
        typeof window !== "undefined"
            ? Math.min(scrollY / Math.max(document.body.scrollHeight - window.innerHeight, 1), 1)
            : 0;

    return (
        <>
            <style>{`
        body { background: #F7F9FC; }

        #scroll-bar {
          position: fixed; top: 0; left: 0; height: 3px; z-index: 9999;
          background: linear-gradient(90deg, #2563EB, #6777AD, #60a5fa);
          transition: width 0.05s linear;
        }

        .ripple {
          position: fixed; border-radius: 50%; pointer-events: none; z-index: 9996;
          border: 2px solid rgba(37,99,235,0.5); animation: ripple-out 0.6s ease-out forwards;
        }
        @keyframes ripple-out { 0% { width:8px;height:8px;opacity:1;margin:-4px;} 100% { width:60px;height:60px;opacity:0;margin:-30px;} }

        .reveal { opacity: 0; transform: translateY(28px); transition: opacity .7s cubic-bezier(.22,1,.36,1), transform .7s cubic-bezier(.22,1,.36,1); }
        .reveal.revealed { opacity: 1; transform: translateY(0); }

        @keyframes fadeSlideUp { from { opacity:0; transform: translateY(24px);} to { opacity:1; transform: translateY(0);} }
        .hero-eyebrow { animation: fadeSlideUp .7s cubic-bezier(.22,1,.36,1) 0s both; }
        .hero-title   { animation: fadeSlideUp .8s cubic-bezier(.22,1,.36,1) .1s both; }
        .hero-sub     { animation: fadeSlideUp .8s cubic-bezier(.22,1,.36,1) .22s both; }
        .hero-btns    { animation: fadeSlideUp .8s cubic-bezier(.22,1,.36,1) .34s both; }
        .hero-visual  { animation: fadeSlideUp .9s cubic-bezier(.22,1,.36,1) .2s both; }

        .magnetic { white-space: nowrap; transition: transform .45s cubic-bezier(.22,1,.36,1); }

        .logo-card { transition: transform .35s cubic-bezier(.22,1,.36,1), box-shadow .35s ease, border-color .35s ease; }
        .logo-card:hover { transform: translateY(-4px); box-shadow: 0 16px 32px rgba(37,99,235,0.12); border-color: #bfdbfe; }
        .logo-card:hover img { transform: scale(1.06); }
        .logo-card img { transition: transform .5s cubic-bezier(.22,1,.36,1); }

        @keyframes card-in { from { opacity:0; transform: translateY(14px) scale(.98);} to { opacity:1; transform: none;} }
        .card-in { animation: card-in .45s cubic-bezier(.22,1,.36,1) both; }

        @keyframes float-up-down { 0%,100% { transform: translateY(0);} 50% { transform: translateY(-10px);} }
        .float-card { animation: float-up-down 5s ease-in-out infinite; }

        /* hero logo cards: gentle breathing (only grows, so the banner never peeks out) */
        @keyframes card-breathe { 0%,100% { transform: scale(1);} 50% { transform: scale(1.035);} }
        .hero-logo-card { animation: card-breathe 4.5s ease-in-out infinite; transition: box-shadow .3s ease, width .6s cubic-bezier(.22,1,.36,1); interpolate-size: allow-keywords; }
        .hero-logo-card:hover { box-shadow: 0 20px 44px rgba(37,99,235,0.24); }

        /* pulsing rings on the orbit dots */
        @keyframes orbit-ping { 0% { box-shadow: 0 0 0 0 rgba(168,85,247,.55);} 100% { box-shadow: 0 0 0 14px rgba(168,85,247,0);} }
        .orbit-ping { transform: translate(-50%,-50%); animation: orbit-ping 2.4s ease-out infinite; }

        /* mouse-driven 3D tilt + depth parallax */
        .hero-tilt { transform: perspective(1400px) rotateY(calc(var(--mx, 0) * 5deg)) rotateX(calc(var(--my, 0) * -4deg)); transition: transform .6s cubic-bezier(.22,1,.36,1); will-change: transform; }
        .hero-cards { transform: translate3d(calc(var(--mx, 0) * 7px), calc(var(--my, 0) * 7px), 0); transition: transform .6s cubic-bezier(.22,1,.36,1); }
        .hero-fx { transform: translate3d(calc(var(--mx, 0) * 3px), calc(var(--my, 0) * 3px), 0); transition: transform .6s cubic-bezier(.22,1,.36,1); }

        /* light sweep across a card when its logo changes */
        .card-shine { position: absolute; inset: 0; pointer-events: none; }
        .card-shine::after { content: ""; position: absolute; top: -10%; bottom: -10%; width: 35%; left: -50%; transform: skewX(-18deg);
          background: linear-gradient(90deg, transparent, rgba(147,197,253,.45), transparent); animation: card-shine 1s cubic-bezier(.22,1,.36,1) both; }
        @keyframes card-shine { to { left: 120%; } }

        @media (prefers-reduced-motion: reduce) {
          .float-card, .hero-logo-card, .orbit-ping { animation: none; }
          .hero-tilt, .hero-cards, .hero-fx { transform: none; }
        }
      `}</style>

            <div id="scroll-bar" style={{ width: `${scrollProgress * 100}%` }} />


            <main
                className={`${jakarta.className} min-h-screen bg-[#F7F9FC] text-slate-900 antialiased`}
                onClick={(e) => {
                    const ripple = document.createElement("div");
                    ripple.className = "ripple";
                    ripple.style.left = `${e.clientX}px`;
                    ripple.style.top = `${e.clientY}px`;
                    document.body.appendChild(ripple);
                    setTimeout(() => ripple.remove(), 700);
                }}
            >
                {/* HERO */}
                <section className="w-full overflow-hidden">
                    <div className="max-w-7xl mx-auto px-6 pt-6">
                        <nav aria-label="Breadcrumb" className="text-xs font-medium text-slate-500">
                            <a href="/" className="hover:text-blue-600 transition-colors">Home</a>
                            <span className="mx-2 text-slate-300">/</span>
                            <span className="text-slate-900">Our Clients</span>
                        </nav>
                    </div>

                    <div className="max-w-7xl mx-auto px-6 pt-10 pb-10 grid md:grid-cols-2 gap-10 items-center">
                        <div>
                            <span className="hero-eyebrow inline-block bg-blue-100 text-blue-700 font-bold text-[11px] tracking-wider uppercase px-3 py-1 rounded-full mb-5">
                                Our Clients
                            </span>
                            <h1 className="hero-title text-4xl md:text-[3.2rem] font-extrabold tracking-tight leading-[1.1] text-slate-900">
                                Built on <span className="text-blue-600">Partnerships.</span>{" "}
                                <br />
                                Proven Across Industries.
                            </h1>
                            <p className="hero-sub mt-6 text-slate-500 text-lg leading-relaxed max-w-lg">
                                From established global brands to ambitious growing businesses, we work alongside teams to design, build and
                                grow digital experiences that move businesses forward.
                            </p>
                            <div className="hero-btns mt-8 flex flex-wrap gap-4">
                                <a
                                    href="/case-studies"
                                    className="magnetic bg-blue-600 hover:bg-blue-700 text-white px-7 py-3.5 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                                >
                                    Explore Case Studies <ArrowRight size={16} />
                                </a>
                                <a
                                    href="/contact"
                                    className="magnetic border border-blue-600 text-blue-700 hover:bg-blue-50 px-7 py-3.5 rounded-lg font-semibold flex items-center gap-2 transition-colors"
                                >
                                    Discuss a Project <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>

                        <div className="hero-visual relative flex justify-center items-center min-h-[400px]">
                            <div
                                aria-hidden
                                className="pointer-events-none absolute inset-[-10%]"
                                style={{
                                    background:
                                        "radial-gradient(closest-side, rgba(147,197,253,0.55), rgba(191,219,254,0.35) 45%, rgba(247,249,252,0) 100%)",
                                    filter: "blur(30px)",
                                }}
                            />
                            {/* Globe banner with animated client-logo cards */}
                            <HeroGlobe />
                        </div>
                    </div>

                    {/* FEATURED LOGO STRIP */}
                    <div className="max-w-7xl mx-auto px-6 pb-7">
                        <div className="reveal bg-white rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(15,23,42,0.06)] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 items-center py-2">
                            {featured.map((b, i) => (
                                <div
                                    key={b.name}
                                    className={`h-20 flex items-center justify-center px-6 ${i < featured.length - 1 ? "md:border-r md:border-slate-200" : ""
                                        }`}
                                >
                                    <SafeImg
                                        src={b.logo}
                                        alt={b.name}
                                        title={b.name}
                                        className={`${b.size} w-auto max-w-[150px] object-contain transition duration-300 hover:scale-105`}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CLIENT PORTFOLIO */}
                <section className="max-w-7xl mx-auto px-6 py-14">
                    <div className="reveal text-center mb-8">
                        <h2 className="text-3xl md:text-[2.5rem] font-extrabold tracking-tight text-slate-900">A Diverse Client Portfolio</h2>
                        <p className="text-slate-600 mt-3">
                            Different industries. Different challenges. A shared focus on meaningful digital progress.
                        </p>
                    </div>

                    {/* Filters */}
                    <div className="reveal flex flex-wrap justify-center gap-3 mb-10">
                        {filters.map((f) => {
                            const active = f === activeFilter;
                            return (
                                <button
                                    key={f}
                                    type="button"
                                    onClick={() => setActiveFilter(f)}
                                    className={`px-5 py-2 rounded-full text-[13px] font-medium border transition-colors ${active
                                        ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                                        : "bg-white border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-600"
                                        }`}
                                >
                                    {f}
                                </button>
                            );
                        })}
                    </div>

                    {/* Logo grid */}
                    <div key={activeFilter} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {visibleClients.map((c, i) => (
                            <div
                                key={c.name}
                                className="card-in logo-card bg-white rounded-xl border border-slate-100 shadow-sm px-4 pt-5 pb-4 flex flex-col items-center justify-between text-center"
                                style={{ animationDelay: `${Math.min(i, 12) * 40}ms` }}
                            >
                                <div className="h-16 md:h-[72px] w-full flex items-center justify-center">
                                    <SafeImg
                                        src={c.logo}
                                        alt={`${c.name} logo`}
                                        className={`${c.tall ? "h-14 md:h-16" : "h-10 md:h-11"} w-auto max-w-[80%] object-contain`}
                                    />
                                </div>
                                <p className="mt-3 text-[13px] font-medium text-slate-700">{c.name}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

        </>
    );
}