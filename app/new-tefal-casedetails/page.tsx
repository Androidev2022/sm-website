"use client";

import Image from "next/image";
import { CaseStudyEffects, Reveal } from "@/components/CaseStudyEffects";
import { WHATSAPP_URL } from "@/lib/contact";

/* Brand colours taken from the Tefal site: white surfaces with Tefal red (#E30613) accents. */
const RED = "#E30613";
const LIVE_URL = "https://www.tefal.co.in";

/* ---- Key figures (scope facts, not results) ---- */
const stats = [
    { value: "6", label: "Menu Sections", sub: "Clear top navigation" },
    { value: "4", label: "Quick Contacts", sub: "Phone, email, WhatsApp, map" },
    { value: "4", label: "Product Benefits", sub: "Shown in the hero banner" },
    { value: "4+", label: "Category Cards", sub: "Explore Our Range" },
    { value: "1", label: "Chat Assistant", sub: "Always one tap away" },
];

/* ---- 01 Executive Summary ---- */
const execSummary = {
    heading: "A Homepage Built for Product Discovery",
    body: "Tefal India sells cookware, kitchen electricals and garment care across a wide catalogue. The homepage had one job: help shoppers find the right product quickly, and reach Tefal easily whenever they needed help.",
    body2:
        "We designed a clean e-commerce homepage around that goal: a header with a prominent product search, a promotional hero banner for the latest range, visual category cards with a clear hover state, and contact and chat options that stay on screen while shoppers scroll.",
    meta: [
        { label: "Platform", value: "D2C E-commerce Store" },
        { label: "Focus", value: "Homepage & Categories" },
        { label: "Style", value: "White & Tefal Red" },
        { label: "Goal", value: "Faster Product Discovery", accent: true },
    ],
};

/* ---- 02 Header ---- */
const navItems = ["About Us", "Our Products", "Blogs", "Locate Us", "Contact Us", "Service"];
const headerParts = [
    { title: "Brand Logo", desc: "The Tefal logo anchors the left of the header." },
    { title: "Product Search", desc: "A prominent search bar in the centre, so shoppers can jump straight to a product." },
    { title: "Contact Options", desc: "Phone and WhatsApp icons on the right for instant help." },
    { title: "Navigation Menu", desc: "Six clear sections: About Us, Our Products, Blogs, Locate Us, Contact Us and Service." },
    { title: "Quick Contact Bar", desc: "A fixed vertical sidebar on the left with phone, email, WhatsApp and location." },
];

/* ---- 03 Hero banner ---- */
const heroBenefits = ["Triply Construction", "All Hob Compatible", "Stainless Steel Rivets", "Better Concavity"];
const heroParts = [
    "Large promotional heading for the Intensium Stainless Steel Tri-ply collection",
    "Lifestyle photography and promotional product visuals",
    "Key product benefits laid out in a single horizontal row",
    "A collage of product images on the right",
    "Left and right arrows to browse promotional banners",
];

/* ---- 04 Explore Our Range ---- */
const categories = [
    { name: "Cookware", image: "/images/products/cookware.png" },
    { name: "Kitchen Electricals", image: "/images/products/kitchen-appliances.png" },
    { name: "Steam Iron", image: "/images/products/linen-irons.png" },
    { name: "Pressure Cookers", image: "/images/products/pressure-cookers.png" },
];
const cardRules = [
    "Large product image",
    "Category name below the image",
    "Rounded image corners",
    "Consistent card size & spacing",
    "Responsive multi-column grid",
];

/* ---- 05 Hover interaction ---- */
const hoverSteps = [
    { n: "01", title: "Hover", desc: "The shopper moves the pointer over a category card" },
    { n: "02", title: "Highlight", desc: "A red border appears around the complete card" },
    { n: "03", title: "Signal", desc: "The card clearly reads as clickable" },
    { n: "04", title: "Preview", desc: "The browser shows the category URL before the click" },
];

/* ---- Design approach ---- */
const designPrinciples = [
    { title: "Clean White Layout", desc: "A white background keeps the focus on the products." },
    { title: "Red Brand Accents", desc: "Tefal red marks what matters: actions, highlights and hover states." },
    { title: "Large Product Imagery", desc: "Big, clear photos let shoppers recognise products at a glance." },
    { title: "Simple Navigation", desc: "Six top-level sections and a search bar, nothing more." },
    { title: "Support Always Visible", desc: "Contact bar and chat assistant stay on screen while scrolling." },
];

/* ---- Icons ---- */
function Check({ className = "text-emerald-500" }: { className?: string }) {
    return (
        <svg className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${className}`} viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
                fillRule="evenodd"
                d="M16.704 5.29a1 1 0 010 1.415l-7.25 7.25a1 1 0 01-1.415 0l-3.25-3.25a1 1 0 111.415-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                clipRule="evenodd"
            />
        </svg>
    );
}

function IconStar() {
    return (
        <svg className="h-4 w-4" style={{ color: RED }} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.5l2.9 6 6.6.6-5 4.4 1.5 6.5-6-3.5-6 3.5 1.5-6.5-5-4.4 6.6-.6z" />
        </svg>
    );
}

function IconLock() {
    return (
        <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="5" y="11" width="14" height="9" rx="2" />
            <path d="M8 11V7a4 4 0 018 0v4" />
        </svg>
    );
}

function IconSearch() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
        </svg>
    );
}

function IconPhone() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z" />
        </svg>
    );
}

function IconChat() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M21 11.5a8.4 8.4 0 01-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1121 11.5z" />
        </svg>
    );
}

function IconMail() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="M3 7l9 6 9-6" />
        </svg>
    );
}

function IconPin() {
    return (
        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 21s-7-6.1-7-11a7 7 0 0114 0c0 4.9-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
        </svg>
    );
}

function SectionEyebrow({ n, children }: { n?: string; children: React.ReactNode }) {
    return (
        <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-widest" style={{ color: RED }}>
            {n && <span className="text-[#9297A3]">{n}</span>}
            {children}
        </p>
    );
}

const SECTION = "relative z-[1] mx-auto max-w-7xl px-4 sm:px-6 pt-14";

export default function Page() {
    return (
        <main
            className="min-h-screen bg-[#F7F6FD] bg-top bg-no-repeat pb-14 md:pb-20"
            style={{ backgroundImage: "url('/bg.png')", backgroundSize: "100% auto" }}
        >
            <CaseStudyEffects accentRgb="227, 6, 19" />

            {/* HERO */}
            <section className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6 pt-10">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="hero-in">
                        <p className="text-xs font-bold tracking-widest" style={{ color: RED }}>
                            E-COMMERCE · HOMEPAGE UI · PRODUCT DISCOVERY
                        </p>
                        <h1 className="text-[#16151A] mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
                            Tefal India
                            <br />{" "}
                            Homepage &amp; Product
                            <br />{" "}
                            <span style={{ color: RED }}>Discovery</span>
                        </h1>
                        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#6E7180]">
                            How SM Solutions designed a clean e-commerce homepage for Tefal India, with product search
                            up front, a promotional hero banner, interactive category cards and support that is always in
                            reach.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:flex sm:gap-10">
                            <div>
                                <p className="eyebrow mb-1">Client</p>
                                <p className="font-semibold text-[#16151A]">Tefal India</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Industry</p>
                                <p className="font-semibold text-[#16151A]">Home &amp; Kitchen</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Engagement</p>
                                <p className="font-semibold text-[#16151A]">UI/UX &amp; E-commerce</p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                            <a
                                href={LIVE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="whitespace-nowrap rounded-full px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                                style={{ background: RED }}
                            >
                                View Live Site ↗
                            </a>
                            <a
                                href="#range"
                                className="whitespace-nowrap rounded-full border border-gray-300 bg-white px-5 sm:px-6 py-3 text-sm font-semibold text-[#33353F] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gray-50 active:translate-y-0"
                            >
                                Explore the Design ↓
                            </a>
                        </div>
                    </div>

                    <div className="hero-in relative w-full" style={{ animationDelay: "0.12s", aspectRatio: "2488 / 2085" }}>
                        <Image
                            src="/images/tefal-hero-mockup.png"
                            alt="Tefal India website shown on desktop and mobile"
                            fill
                            className="object-contain drop-shadow-xl"
                            sizes="(min-width: 768px) 50vw, 100vw"
                            priority
                        />
                    </div>
                </div>
            </section>

            {/* KEY FIGURES */}
            <section className={SECTION}>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
                    {stats.map((s, i) => (
                        <Reveal key={s.label} delay={i * 70} className={`section-card p-5 ${i === stats.length - 1 ? "col-span-2 sm:col-span-1" : ""}`}>
                            <p className="eyebrow mb-3">{s.label}</p>
                            <div className="flex items-center justify-between">
                                <p className="text-2xl font-extrabold text-[#16151A]">{s.value}</p>
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50">
                                    <IconStar />
                                </span>
                            </div>
                            <p className="mt-1 text-xs text-[#9297A3]">{s.sub}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 01 EXECUTIVE SUMMARY */}
            <section className={SECTION}>
                <div className="grid gap-6 lg:grid-cols-[0.8fr_1.4fr] lg:items-start">
                    <Reveal>
                        <SectionEyebrow n="01">PROJECT OVERVIEW</SectionEyebrow>
                        <h2 className="text-2xl font-extrabold text-[#16151A]">Executive Summary</h2>
                        <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[#6E7180]">
                            What Tefal India&rsquo;s homepage needed to do, and how the design delivers it.
                        </p>
                    </Reveal>

                    <Reveal delay={100} className="section-card p-6 sm:p-8">
                        <h3 className="text-lg font-bold text-[#16151A]">{execSummary.heading}</h3>
                        <p className="mt-3 text-[13px] leading-relaxed text-[#6E7180]">{execSummary.body}</p>
                        <p className="mt-3 text-[13px] leading-relaxed text-[#6E7180]">{execSummary.body2}</p>

                        <div className="mt-7 grid grid-cols-2 gap-6 border-t border-gray-100 pt-6 sm:grid-cols-4">
                            {execSummary.meta.map((m) => (
                                <div key={m.label}>
                                    <p className="eyebrow mb-1">{m.label}</p>
                                    <p className="text-sm font-bold" style={{ color: m.accent ? RED : "#16151A" }}>
                                        {m.value}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 02 HEADER & NAVIGATION */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="02">HEADER &amp; NAVIGATION</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Search First, Help Always Close</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        A clean white header in two rows: brand, search and contact on top, the main menu below.
                    </p>
                </Reveal>

                {/* Header wireframe */}
                <Reveal delay={100} className="section-card mt-7 overflow-hidden">
                    <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3">
                        <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                        <div className="mx-auto flex items-center gap-1.5 rounded-md bg-[#F1F1F5] px-4 py-1 text-[10px] text-[#9297A3]">
                            <IconLock />
                            tefal.co.in
                        </div>
                    </div>
                    <div className="relative bg-white">
                        {/* Floating quick contact bar */}
                        <div className="absolute left-0 top-1/2 hidden -translate-y-1/2 flex-col gap-1 rounded-r-xl p-1.5 text-white sm:flex" style={{ background: RED }}>
                            {[<IconPhone key="p" />, <IconMail key="m" />, <IconChat key="c" />, <IconPin key="l" />].map((icon, i) => (
                                <span key={i} className="flex h-7 w-7 items-center justify-center rounded-lg bg-white/15">
                                    {icon}
                                </span>
                            ))}
                        </div>

                        <div className="px-5 py-4 sm:pl-16 sm:pr-8">
                            <div className="flex items-center gap-4">
                                <p className="text-2xl font-extrabold italic tracking-tight" style={{ color: RED }}>
                                    Tefal
                                </p>
                                <div className="mx-auto hidden w-full max-w-md items-center gap-2 rounded-full border border-gray-200 px-4 py-2 text-[12px] text-[#9297A3] sm:flex">
                                    <IconSearch />
                                    Search for products…
                                </div>
                                <div className="ml-auto flex gap-2 sm:ml-0">
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-red-50" style={{ color: RED }}>
                                        <IconPhone />
                                    </span>
                                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                                        <IconChat />
                                    </span>
                                </div>
                            </div>
                            <nav className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-t border-gray-100 pt-3 text-[12px] font-semibold text-[#33353F]" aria-label="Tefal header menu example">
                                {navItems.map((n) => (
                                    <span key={n} className="transition-colors hover:text-[#E30613]">
                                        {n}
                                    </span>
                                ))}
                            </nav>
                        </div>
                    </div>
                </Reveal>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {headerParts.map((p, i) => (
                        <Reveal key={p.title} delay={i * 60} className="section-card p-5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-50 text-[12px] font-extrabold" style={{ color: RED }}>
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className="mt-3 text-sm font-bold text-[#16151A]">{p.title}</p>
                            <p className="mt-1 text-[12px] leading-relaxed text-[#9297A3]">{p.desc}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 HERO BANNER */}
            <section className={SECTION}>
                <div className="grid items-stretch gap-6 lg:grid-cols-[1fr_1.2fr]">
                    <Reveal className="flex flex-col">
                        <SectionEyebrow n="03">HOMEPAGE HERO BANNER</SectionEyebrow>
                        <h2 className="text-2xl font-extrabold text-[#16151A]">Launching the Latest Range</h2>
                        <p className="mt-3 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                            A large promotional banner introduces the Intensium Stainless Steel Tri-ply collection the
                            moment the page loads.
                        </p>
                        <ul className="mt-6 space-y-3">
                            {heroParts.map((p) => (
                                <li key={p} className="flex items-start gap-2 text-[13px] text-[#4C4F5B]">
                                    <Check className="text-[#E30613]" />
                                    {p}
                                </li>
                            ))}
                        </ul>
                    </Reveal>

                    {/* Banner wireframe */}
                    <Reveal delay={120} className="section-card relative flex flex-col justify-between overflow-hidden p-6 sm:p-8">
                        <div className="grid items-center gap-6 sm:grid-cols-[1.1fr_1fr]">
                            <div>
                                <p className="text-[10px] font-bold tracking-widest" style={{ color: RED }}>
                                    NEW COLLECTION
                                </p>
                                <p className="mt-2 text-2xl font-extrabold leading-tight text-[#16151A]">
                                    Intensium
                                    <br />
                                    Stainless Steel Tri-ply
                                </p>
                                <span className="mt-4 inline-block rounded-full px-4 py-2 text-[11px] font-bold text-white" style={{ background: RED }}>
                                    Shop Now
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                {["/images/products/cookware.png", "/images/products/pressure-cookers.png"].map((src, i) => (
                                    <div key={src} className={`relative overflow-hidden rounded-xl ${i === 0 ? "row-span-2 aspect-[3/4]" : "aspect-square"}`}>
                                        <Image src={src} alt="" fill className="object-cover" sizes="160px" />
                                    </div>
                                ))}
                                <div className="relative aspect-square overflow-hidden rounded-xl">
                                    <Image src="/images/products/air-fryers.png" alt="" fill className="object-cover" sizes="160px" />
                                </div>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-2 gap-2 border-t border-gray-100 pt-5 sm:grid-cols-4">
                            {heroBenefits.map((b) => (
                                <span key={b} className="rounded-lg bg-red-50 px-3 py-2 text-center text-[11px] font-bold text-[#B0040F]">
                                    {b}
                                </span>
                            ))}
                        </div>

                        <span className="absolute left-2 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#33353F] shadow sm:flex" aria-hidden="true">
                            ‹
                        </span>
                        <span className="absolute right-2 top-1/2 hidden h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-white text-[#33353F] shadow sm:flex" aria-hidden="true">
                            ›
                        </span>
                    </Reveal>
                </div>
            </section>

            {/* 04 EXPLORE OUR RANGE */}
            <section id="range" className={`${SECTION} scroll-mt-24`}>
                <Reveal>
                    <SectionEyebrow n="04">EXPLORE OUR RANGE</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Categories Shoppers Can See</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Product categories in a visual card layout. Hover over a card to see the interaction we designed.
                    </p>
                </Reveal>

                <Reveal delay={100} className="section-card mt-7 p-5 sm:p-7">
                    <p className="text-center text-lg font-extrabold text-[#16151A]">Explore Our Range</p>
                    <div className="mt-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
                        {categories.map((c) => (
                            <div
                                key={c.name}
                                className="group cursor-pointer rounded-2xl border-2 border-transparent bg-white p-2 transition-colors duration-200 hover:border-[#E30613]"
                            >
                                <div className="relative aspect-square overflow-hidden rounded-xl">
                                    <Image
                                        src={c.image}
                                        alt={c.name}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                                        sizes="(min-width: 1024px) 22vw, 45vw"
                                    />
                                </div>
                                <p className="mt-3 pb-1 text-center text-[13px] font-bold text-[#16151A] transition-colors group-hover:text-[#E30613]">
                                    {c.name}
                                </p>
                            </div>
                        ))}
                    </div>
                    <p className="mt-4 text-center text-[11px] text-[#9297A3]">
                        More categories, including Garment Steamer, continue below the first row.
                    </p>
                </Reveal>

                <div className="mt-4 flex flex-wrap gap-2">
                    {cardRules.map((r) => (
                        <span key={r} className="flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-semibold text-[#4C4F5B] shadow-sm">
                            <Check className="text-[#E30613]" />
                            {r}
                        </span>
                    ))}
                </div>
            </section>

            {/* 05 HOVER INTERACTION (dark banner) */}
            <section className={SECTION}>
                <Reveal style={{ background: "#1A1A1F" }} className="rounded-2xl px-6 py-10 sm:px-12">
                    <p className="mb-3 text-[11px] font-bold tracking-widest" style={{ color: "#FF4D57" }}>
                        05 · HOVER INTERACTION
                    </p>
                    <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Every Card Says &ldquo;Click Me&rdquo;</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/55">
                        Hovering over a card such as Kitchen Electricals outlines it in red, so shoppers always know where
                        a click will take them.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                        {hoverSteps.map((s, i) => (
                            <Reveal key={s.n} delay={i * 80} className="relative pr-6">
                                <p className="text-2xl font-extrabold" style={{ color: "#FF4D57" }}>
                                    {s.n}
                                </p>
                                <p className="mt-3 text-sm font-bold text-white">{s.title}</p>
                                <p className="mt-1 text-[12px] leading-relaxed text-white/50">{s.desc}</p>
                                {i < hoverSteps.length - 1 && (
                                    <span className="absolute right-3 top-2 hidden text-xl text-white/25 lg:block" aria-hidden="true">
                                        →
                                    </span>
                                )}
                            </Reveal>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 06 CHAT ASSISTANT / DESIGN APPROACH */}
            <section className={SECTION}>
                <div className="grid gap-6 lg:grid-cols-[1fr_1.3fr]">
                    <div className="flex flex-col">
                        <Reveal>
                            <SectionEyebrow n="06">FLOATING CHAT ASSISTANT</SectionEyebrow>
                            <h2 className="text-2xl font-extrabold text-[#16151A]">Support That Follows the Shopper</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                A chatbot sits in the bottom-right corner and stays in place while the page scrolls.
                            </p>
                        </Reveal>

                        <Reveal delay={100} className="section-card relative min-h-[220px] flex-1 overflow-hidden p-6">
                            <ul className="space-y-3">
                                {["Circular chatbot avatar", "Welcome message in a red speech bubble", "Fixed position, always accessible"].map((p) => (
                                    <li key={p} className="flex items-start gap-2 text-[13px] text-[#4C4F5B]">
                                        <Check />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                            <div className="absolute bottom-5 right-5 flex items-end gap-2">
                                <p className="max-w-[170px] rounded-2xl rounded-br-sm px-3.5 py-2.5 text-[12px] font-medium leading-snug text-white shadow-lg" style={{ background: RED }}>
                                    Hi! How can I help you today?
                                </p>
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 border-white bg-white text-[#E30613] shadow-lg">
                                    <IconChat />
                                </span>
                            </div>
                        </Reveal>
                    </div>

                    <div className="flex flex-col">
                        <Reveal delay={80}>
                            <SectionEyebrow n="07">DESIGN APPROACH</SectionEyebrow>
                            <h2 className="text-2xl font-extrabold text-[#16151A]">Clean, Red-Accented E-commerce</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                Five principles kept the homepage focused on finding products and getting help.
                            </p>
                        </Reveal>

                        <Reveal delay={180} className="section-card flex-1 p-6 sm:p-7">
                            <ol className="space-y-4">
                                {designPrinciples.map((d, i) => (
                                    <li key={d.title} className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-white" style={{ background: RED }}>
                                            {i + 1}
                                        </span>
                                        <div>
                                            <p className="text-[14px] font-bold text-[#16151A]">{d.title}</p>
                                            <p className="mt-0.5 text-[13px] leading-relaxed text-[#6E7180]">{d.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className={SECTION}>
                <Reveal style={{ background: RED }} className="relative flex min-h-[260px] flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl px-6 py-10 sm:flex-row sm:items-center sm:px-12">
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
                            Want shoppers to find products faster?
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/80 sm:text-[15px]">
                            Let&apos;s design an e-commerce experience with clear navigation, strong product imagery and
                            support that is always in reach.
                        </p>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#E30613] shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                        >
                            Connect With Us
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>

                    <div className="relative hidden h-40 w-40 shrink-0 sm:block sm:h-48 sm:w-48">
                        <Image src="/images/rocket-growth.png" alt="" fill className="object-contain" sizes="192px" />
                    </div>
                </Reveal>
            </section>
        </main>
    );
}
