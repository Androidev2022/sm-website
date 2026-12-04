"use client";

import Image from "next/image";
import { CaseStudyEffects, Reveal } from "@/components/CaseStudyEffects";
import { WHATSAPP_URL } from "@/lib/contact";

/* Brand colours taken from the Co Build app: black with a bright orange accent. */

const SIMULATOR_URL = "https://cobuild-simulator-frontend.vercel.app";

/* ---- Key figures (scope facts, not results) ---- */
const stats = [
    { value: "2", label: "Languages", sub: "English & Arabic" },
    { value: "6", label: "Milestones", sub: "Phase 1 delivery" },
    { value: "3", label: "Demo Projects", sub: "In the simulator" },
    { value: "6", label: "Email Alert Types", sub: "From KYC to events" },
    { value: "7", label: "Community Channels", sub: "Discord, X, Telegram & more" },
];

/* ---- 01 Executive Summary ---- */
const execSummary = {
    heading: "Making Construction Investment Easy to Understand and Try",
    body: "Co Build is a real estate investment platform that lets people discover construction projects, follow their funding and progress, and invest. Because the model is new to most users, the first phase focuses on explaining it clearly and letting people try it safely.",
    body2:
        "We built a bilingual English and Arabic web platform with invite-only registration, an interactive landing page explaining the COBUILD matrix, project discovery and detail pages, an investment dashboard, and the COBUILD Simulator, where users invest demo coins in sample projects. An admin panel manages invitations, users and projects.",
    meta: [
        { label: "Platform", value: "Web App + Admin Panel" },
        { label: "Languages", value: "English & Arabic" },
        { label: "Access", value: "Invite-Only + EOI" },
        { label: "Highlight", value: "COBUILD Simulator", accent: true },
    ],
};

/* ---- 02 Features ---- */
const features = [
    { title: "Interactive Landing Page", desc: "An interactive element that explains the COBUILD matrix to new visitors." },
    { title: "Invite-Only Access", desc: "Registration with invitation codes, plus an Expression of Interest form for newcomers." },
    { title: "Secure Authentication", desc: "OTP verification, token refresh, password reset and change password." },
    { title: "Account Management", desc: "Profile, bio, photo and preferences, plus transaction history filtered by date." },
    { title: "Project Discovery", desc: "Featured projects with hero banners, key metrics and calls to action." },
    { title: "Project Menu", desc: "Planned and active projects, filtered by type and price and sorted by ROI or deadline." },
    { title: "Project Details", desc: "Real-time funding progress, with options to bookmark or share." },
    { title: "Portfolio & Wishlist", desc: "My Portfolio for investments and a wishlist for projects to watch." },
    { title: "Investment Dashboard", desc: "Active investments, earnings, payment status and investment milestones." },
    { title: "COBUILD Simulator", desc: "Invest demo coins in sample projects and follow simulated construction." },
    { title: "Email Notifications", desc: "Login & KYC, investments, project and transaction updates, events and custom alerts." },
    { title: "Community", desc: "Widgets for Email, Discord, X, Telegram, Instagram, YouTube and TikTok." },
];

/* ---- 03 Challenge ---- */
const problemStatement = [
    {
        title: "A New Investment Model to Explain",
        desc: "Investing in construction projects is unfamiliar to most people, so the platform had to explain the COBUILD model clearly before asking anyone to invest.",
    },
    {
        title: "A Controlled, Invite-Only Launch",
        desc: "Early access needed to be limited to invited users, while still capturing interest from new visitors through an Expression of Interest form.",
    },
    {
        title: "A Bilingual Audience",
        desc: "The platform had to work fully in both English and Arabic from day one.",
    },
];

/* ---- 04 Simulator ---- */
const simulatorSteps = [
    "Sign in and land directly on Project Discovery",
    "Browse three demo projects with sample details",
    "Open a project to see its funding progress and key metrics",
    "Invest demo coins from the simulator wallet",
    "Follow simulated construction progress on the project",
    "Track investments and earnings on the dashboard",
];
const simulatorAreas = ["Project Discovery", "Wallet", "Community"];

/* ---- Roadmap (dark banner) ---- */
const roadmap = [
    { n: "M1", title: "Foundation", desc: "Project setup, English & Arabic, database, landing page and authentication" },
    { n: "M2", title: "Discovery", desc: "Project discovery homepage, key metrics, portfolio and wishlist" },
    { n: "M3", title: "Project Menu", desc: "Project listings with filters by type and price, and sorting" },
    { n: "M4", title: "Project Details", desc: "Real-time funding progress, bookmarking and sharing" },
    { n: "M5", title: "Invest & Simulate", desc: "Email notifications, investment dashboard and the COBUILD Simulator" },
    { n: "M6", title: "Community & Admin", desc: "Community widgets, project management and user management" },
];

/* ---- 06 Solution showcase ---- */
const solutionCards = [
    {
        title: "Project Discovery",
        desc: "Registered users land straight on a homepage of featured projects with hero banners and calls to action, showing funding progress, deadline, location, developer, project type, construction status, news and highlights.",
        badge: "Key Metrics at a Glance",
    },
    {
        title: "Project Menu & Details",
        desc: "Every planned and active project with thumbnails, filters for project type and price range, and sorting by popularity, ROI, deadline or type. Each project page shows real-time funding progress and can be bookmarked or shared.",
        badge: "Filter, Sort & Share",
    },
    {
        title: "Investment Dashboard",
        desc: "A clear overview of active investments and earnings, with transparent payment status, investment milestones and a transaction history filtered by date range.",
        badge: "Transparent by Design",
    },
];

const authFeatures = [
    "Registration with invitation code",
    "OTP verification & resend",
    "Secure login & logout",
    "Token refresh for long sessions",
    "Forgot & reset password",
    "Change password",
    "Expression of Interest form",
    "Founders' LinkedIn for new contacts",
];

/* ---- 07 Admin ---- */
const adminCards = [
    {
        title: "Access & Users",
        points: ["Admin login & secure sessions", "Generate invitation codes", "Paginated list of all codes", "Create new admins", "View, update & delete users", "Review all EOI submissions"],
    },
    {
        title: "Projects & Communication",
        points: ["Create & upload projects", "Add project details & visuals", "Attach project documents", "Send custom notifications", "Manage user roles", "Manage permissions & profiles"],
    },
];

/* ---- 08 Scope ---- */
const builtIn = [
    "English & Arabic (multilingual setup)",
    "Responsive on desktop, tablet & mobile",
    "Email notifications",
    "Database built for upcoming modules",
    "Manual testing by developers",
];

const laterPhases = [
    "WCAG 2.1 accessibility",
    "Screen reader & keyboard navigation",
    "Advanced charts & graphs",
    "Video / animated user guide",
    "Full investment dashboard",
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

function IconCrossCircle() {
    return (
        <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
            <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm-2.03-11.03a.75.75 0 00-1.06 1.06L8.94 10l-2.03 2.03a.75.75 0 101.06 1.06L10 11.06l2.03 2.03a.75.75 0 101.06-1.06L11.06 10l2.03-2.03a.75.75 0 10-1.06-1.06L10 8.94 7.97 6.97z"
                clipRule="evenodd"
            />
        </svg>
    );
}

function IconBuilding() {
    return (
        <svg className="h-4 w-4 text-orange-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 21V5a1 1 0 011-1h9a1 1 0 011 1v16" />
            <path d="M15 9h4a1 1 0 011 1v11" />
            <path d="M8 8h3M8 12h3M8 16h3M3 21h18" />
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

function SectionEyebrow({ n, children }: { n?: string; children: React.ReactNode }) {
    return (
        <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-widest text-orange-600">
            {n && <span className="text-[#9297A3]">{n}</span>}
            {children}
        </p>
    );
}

function NumberedEyebrow({ n, children }: { n: string; children: React.ReactNode }) {
    return (
        <p className="flex items-center gap-2">
            <span className="rounded-md bg-orange-100 px-1.5 py-0.5 text-[11px] font-extrabold text-orange-600">{n}</span>
            <span className="text-[11px] font-bold tracking-wide text-[#9297A3]">{children}</span>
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
            <CaseStudyEffects accentRgb="234, 88, 12" />

            {/* HERO */}
            <section className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6 pt-10">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="hero-in">
                        <p className="text-xs font-bold tracking-widest text-orange-600">PROPTECH · INVESTMENT PLATFORM CASE STUDY</p>
                        <h1 className="text-[#16151A] mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
                            Co Build
                            <br />{" "}
                            Real Estate Investment
                            <br />{" "}
                            <span className="text-orange-600">Platform</span>
                        </h1>
                        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#6E7180]">
                            How SM Solutions built a bilingual platform where people discover construction projects,
                            follow their progress and try investing risk-free in the COBUILD Simulator.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:flex sm:gap-10">
                            <div>
                                <p className="eyebrow mb-1">Client</p>
                                <p className="font-semibold text-[#16151A]">Co Build</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Industry</p>
                                <p className="font-semibold text-[#16151A]">Real Estate &amp; PropTech</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Engagement</p>
                                <p className="font-semibold text-[#16151A]">Web App &amp; Admin Panel</p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                            <a
                                href={SIMULATOR_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="whitespace-nowrap rounded-full bg-orange-600 px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-orange-700 active:translate-y-0"
                            >
                                Try the Live Simulator ↗
                            </a>
                            <a
                                href="#features"
                                className="whitespace-nowrap rounded-full border border-gray-300 bg-white px-5 sm:px-6 py-3 text-sm font-semibold text-[#33353F] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gray-50 active:translate-y-0"
                            >
                                Explore the Platform ↓
                            </a>
                        </div>
                    </div>

                    {/* Browser mockup */}
                    <div className="hero-in" style={{ animationDelay: "0.12s" }}>
                        <div className="overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-xl shadow-orange-950/10">
                            <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3">
                                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                <div className="mx-auto flex items-center gap-1.5 rounded-md bg-[#F1F1F5] px-4 py-1 text-[10px] text-[#9297A3]">
                                    <IconLock />
                                    cobuild / home
                                </div>
                            </div>
                            <div className="relative w-full bg-black" style={{ aspectRatio: "1885 / 880" }}>
                                <Image
                                    src="/case-studies/co-build.png"
                                    alt="Co Build landing page with an interactive 3D building model, language switch and login button"
                                    fill
                                    className="object-cover"
                                    sizes="(min-width: 768px) 50vw, 100vw"
                                    priority
                                />
                            </div>
                        </div>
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
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50">
                                    <IconBuilding />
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
                            What Co Build needed for its first phase, and the platform we built to deliver it.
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
                                    <p className={`text-sm font-bold ${m.accent ? "text-orange-600" : "text-[#16151A]"}`}>{m.value}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 02 FEATURES */}
            <section id="features" className={`${SECTION} scroll-mt-24`}>
                <Reveal>
                    <SectionEyebrow n="02">THE PLATFORM</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Everything an Investor Needs</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        From the first visit to tracking an investment, every step has a dedicated part of the platform.
                    </p>
                </Reveal>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {features.map((m, i) => (
                        <Reveal key={m.title} delay={(i % 4) * 60} className="section-card p-5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-50 text-[12px] font-extrabold text-orange-600">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className="mt-3 text-sm font-bold text-[#16151A]">{m.title}</p>
                            <p className="mt-1 text-[12px] leading-relaxed text-[#9297A3]">{m.desc}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 CHALLENGE / 04 SIMULATOR */}
            <section className={SECTION}>
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col">
                        <Reveal>
                            <NumberedEyebrow n="03">THE CHALLENGE</NumberedEyebrow>
                            <h2 className="mt-3 text-2xl font-extrabold text-[#16151A]">The Problem Statement</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                Launching a new kind of investment platform came with three clear challenges.
                            </p>
                        </Reveal>

                        <Reveal delay={100} className="section-card flex-1 p-6 sm:p-7">
                            <div className="space-y-6">
                                {problemStatement.map((c) => (
                                    <div key={c.title} className="flex gap-3">
                                        <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-rose-50 text-rose-500">
                                            <IconCrossCircle />
                                        </span>
                                        <div>
                                            <p className="text-[15px] font-bold text-[#16151A]">{c.title}</p>
                                            <p className="mt-0.5 max-w-sm text-[13px] leading-relaxed text-[#6E7180]">{c.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </Reveal>
                    </div>

                    <div id="simulator" className="flex scroll-mt-24 flex-col">
                        <Reveal delay={80}>
                            <NumberedEyebrow n="04">COBUILD SIMULATOR</NumberedEyebrow>
                            <h2 className="mt-3 text-2xl font-extrabold text-[#16151A]">Try Investing, Risk-Free</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                The simulator lets users experience the full investment journey with demo coins.
                            </p>
                        </Reveal>

                        <Reveal delay={180} className="section-card flex-1 p-6 sm:p-7">
                            <ol className="space-y-3.5">
                                {simulatorSteps.map((step, i) => (
                                    <li key={step} className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-[11px] font-bold text-orange-500">
                                            {i + 1}
                                        </span>
                                        <p className="pt-0.5 text-[13px] leading-relaxed text-[#4C4F5B]">{step}</p>
                                    </li>
                                ))}
                            </ol>

                            <p className="mt-6 text-[11px] font-bold tracking-wide text-[#16151A]">SIMULATOR SECTIONS</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {simulatorAreas.map((a) => (
                                    <span key={a} className="rounded-full bg-orange-50 px-3 py-1.5 text-[11px] font-semibold text-orange-700">
                                        {a}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-6 rounded-xl border border-orange-100 bg-orange-50 px-4 py-3 text-[12px] leading-relaxed text-orange-800">
                                The simulator uses the same Project Discovery experience as the live platform, so users
                                learn exactly how real investing will work.
                            </p>

                            <a
                                href={SIMULATOR_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-5 inline-flex items-center gap-2 rounded-full bg-black px-5 py-2.5 text-[13px] font-semibold text-white transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                            >
                                Try the COBUILD Simulator <span aria-hidden="true">↗</span>
                            </a>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* ROADMAP (dark banner) */}
            <section className={SECTION}>
                <Reveal style={{ background: "#0B0B0C" }} className="rounded-2xl px-6 py-10 sm:px-12">
                    <p className="mb-3 text-[11px] font-bold tracking-widest text-orange-500">05 · PHASE 1 ROADMAP</p>
                    <h2 className="text-2xl font-extrabold text-white sm:text-3xl">Six Milestones to Launch</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/50">
                        Each milestone covers both frontend and backend and takes around 15 working days, followed by a
                        round of manual testing.
                    </p>

                    <div className="mt-10 grid grid-cols-2 gap-y-8 sm:grid-cols-3 lg:grid-cols-6">
                        {roadmap.map((r, i) => (
                            <Reveal key={r.n} delay={i * 70} className="pr-5">
                                <p className="text-2xl font-extrabold text-orange-500">{r.n}</p>
                                <p className="mt-3 text-sm font-bold text-white">{r.title}</p>
                                <p className="mt-1 text-[12px] leading-relaxed text-white/45">{r.desc}</p>
                            </Reveal>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 06 SOLUTION SHOWCASE */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="06">SOLUTION SHOWCASE</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">From Discovery to Dashboard</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Clear project information and secure access, so users can invest with confidence.
                    </p>
                </Reveal>

                <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col gap-6">
                        {solutionCards.map((c, i) => (
                            <Reveal key={c.title} delay={i * 100} className="section-card flex-1 p-6">
                                <p className="text-xl font-bold text-[#16151A]">{c.title}</p>
                                <p className="mt-2 text-[15px] leading-relaxed text-[#6E7180]">{c.desc}</p>
                                <span className="mt-4 inline-block rounded-full bg-orange-50 px-3 py-1 text-[11px] font-bold text-orange-700">
                                    {c.badge}
                                </span>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={120} className="section-card flex h-full flex-col overflow-hidden">
                        <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
                            <p className="text-[11px] font-bold tracking-widest text-orange-600">SECURE, INVITE-ONLY ACCESS</p>
                            <span className="rounded-full bg-black px-3 py-1 text-[10px] font-bold text-white">EN · AR</span>
                        </div>
                        <ul className="grid flex-1 content-start gap-y-3.5 p-5">
                            {authFeatures.map((f) => (
                                <li key={f} className="flex items-start gap-2 text-[13px] text-[#4C4F5B]">
                                    <Check />
                                    {f}
                                </li>
                            ))}
                        </ul>
                        <p className="mx-5 mb-5 rounded-xl border border-gray-100 bg-[#F7F7FA] px-4 py-3 text-[12px] leading-relaxed text-[#6E7180]">
                            New visitors without an invitation submit an Expression of Interest, which the team reviews in
                            the admin panel.
                        </p>
                    </Reveal>
                </div>
            </section>

            {/* 07 ADMIN PANEL */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="07">ADMIN PANEL</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Full Control for the Co Build Team</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        The team manages invitations, users, projects and announcements from one admin panel.
                    </p>
                </Reveal>

                <div className="mt-7 grid gap-6 lg:grid-cols-2">
                    {adminCards.map((card, i) => (
                        <Reveal key={card.title} delay={i * 120} className="section-card p-6">
                            <p className="mb-4 text-[11px] font-bold tracking-widest text-[#9297A3]">{card.title.toUpperCase()}</p>
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {card.points.map((p) => (
                                    <li key={p} className="flex items-start gap-2 rounded-lg bg-[#F7F7FA] px-3 py-2.5 text-[12px] font-medium text-[#4C4F5B]">
                                        <Check className="text-orange-600" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 08 SCOPE */}
            <section className={SECTION}>
                <Reveal className="section-card p-6 sm:p-8">
                    <SectionEyebrow n="08">SCOPE</SectionEyebrow>
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr]">
                        <div>
                            <h2 className="text-2xl font-extrabold leading-tight text-[#16151A]">
                                Built for Phase 1,
                                <br />{" "}
                                Ready to Grow
                            </h2>
                            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[#6E7180]">
                                Phase 1 focuses on the core platform and the simulator. The database is already structured
                                for the modules that follow.
                            </p>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl bg-orange-50/70 p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-extrabold text-[#16151A]">Phase 1</p>
                                    <span className="rounded-full bg-orange-600 px-2.5 py-1 text-[10px] font-bold text-white">INCLUDED</span>
                                </div>
                                <ul className="mt-4 space-y-2.5">
                                    {builtIn.map((p) => (
                                        <li key={p} className="flex items-start gap-2 text-[12px] text-[#4C4F5B]">
                                            <Check />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-2xl bg-[#F7F7FA] p-5">
                                <div className="flex items-center justify-between gap-2">
                                    <p className="text-sm font-extrabold text-[#16151A]">Later Phases</p>
                                    <span className="rounded-full bg-gray-200 px-2.5 py-1 text-[10px] font-bold text-[#4C4F5B]">ROADMAP</span>
                                </div>
                                <ul className="mt-4 space-y-2.5">
                                    {laterPhases.map((p) => (
                                        <li key={p} className="flex items-start gap-2 text-[12px] text-[#6E7180]">
                                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gray-300" />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* CTA */}
            <section className={SECTION}>
                <Reveal style={{ background: "#0B0B0C" }} className="relative flex min-h-[260px] flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl px-6 py-10 sm:flex-row sm:items-center sm:px-12">
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
                            Building a new kind of platform?
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                            Let&apos;s design and build a product your users understand from the first click.
                        </p>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-orange-600 px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-orange-700 active:translate-y-0"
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
