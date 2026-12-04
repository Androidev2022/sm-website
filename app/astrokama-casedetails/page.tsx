"use client";

import Image from "next/image";
import { CaseStudyEffects, Reveal } from "@/components/CaseStudyEffects";
import { WHATSAPP_URL } from "@/lib/contact";

/* Brand colours taken from the Astrokama site: deep plum (#3B0A2A) with gold highlights. */

const LIVE_URL = "https://astrokama.com/";

/* ---- Key figures (scope facts, not results) ---- */
const stats = [
    { value: "3", label: "Integrated Systems", sub: "Website, LMS & store" },
    { value: "10", label: "Core Modules", sub: "One admin panel" },
    { value: "4", label: "Booking Forms", sub: "Astrology, Vastu & Reiki" },
    { value: "10", label: "Article Topics", sub: "Free & paid content" },
    { value: "2", label: "Consultation Modes", sub: "Video call & chamber visit" },
];

/* ---- 01 Executive Summary ---- */
const execSummary = {
    heading: "From Astrology Website to Complete Business Platform",
    body: "Astrokama is the practice of KP astrologer Suvendu Paul, offering consultations, special services such as Vastu Kawach and Reiki, and astrology courses for students. The goal was to transform the existing website into a complete digital business platform.",
    body2:
        "Customers can now book consultations, choose special services, buy products and read astrology articles, while students enrol in courses, pay fees, watch batch videos and verify their certificates. Behind it all, a single admin panel controls bookings, pricing, content, courses, payments, products and shipping.",
    meta: [
        { label: "Platform", value: "Website + LMS + Store" },
        { label: "Control", value: "Central Admin Panel" },
        { label: "Payments", value: "Online, Instalments & Cash" },
        { label: "Approach", value: "3-in-1 Platform", accent: true },
    ],
};

/* ---- 02 Three systems ---- */
const systems = [
    {
        n: "01",
        title: "Astrology Website & Consultation Booking",
        desc: "Where customers discover services, read articles and book a consultation.",
        points: ["Online video & chamber consultations", "Calendar with live slot availability", "Special services with auto-calculated fees", "Free & paid astrology articles"],
    },
    {
        n: "02",
        title: "Learning Management & Student Payments",
        desc: "Where students join courses, learn and manage their fees.",
        points: ["Admissions, batches & branches", "Batch-wise course videos", "Online, instalment & cash fee payments", "QR-verified certificates"],
    },
    {
        n: "03",
        title: "E-commerce & Shipping",
        desc: "Where customers buy astrology products, delivered to their door.",
        points: ["Product listings & inventory", "Warehouse management", "Third-party shipping integration", "Online payment & Cash on Delivery"],
    },
];

/* ---- 03 Modules ---- */
const modules = [
    { title: "Website UI/UX", desc: "Scrollable banner, Lagna, Rashi & Rashifal, editable homepage content and background video." },
    { title: "Consultation Booking", desc: "Online and chamber visits, first-time and follow-up, with calendar slots." },
    { title: "Special Services", desc: "Admin-priced services picked by checkbox, with totals calculated automatically." },
    { title: "Articles & Content", desc: "Free and paid articles with search and hashtag-based discovery." },
    { title: "Courses & Students", desc: "Courses, batches, branches, admissions, alumni and course history." },
    { title: "Video & Course Access", desc: "Batch-specific videos, unlocked for paid students." },
    { title: "Fees & WhatsApp", desc: "Online and instalment payments, late fees and WhatsApp alerts." },
    { title: "Products & E-commerce", desc: "Inventory, warehouse, shipping providers, orders and returns." },
    { title: "Admin Panel", desc: "One place to run bookings, pricing, content, courses, payments and orders." },
    { title: "Responsive Design", desc: "Every key page rebuilt to work on desktop and mobile." },
];

/* ---- 04 Challenge ---- */
const problemStatement = [
    {
        title: "A Website That Couldn't Run the Business",
        desc: "The existing site presented the practice, but bookings, courses, payments and product sales all had to be handled outside it.",
    },
    {
        title: "Students, Batches & Fees Managed Separately",
        desc: "Admissions, batch schedules, instalments and cash collections needed one system that both the admin and students could rely on.",
    },
    {
        title: "Limited on Mobile",
        desc: "Key pages like Consultancy, Courses and the Student Corner needed a proper mobile layout, including a reorganised sidebar.",
    },
];

/* ---- 05 Booking flow ---- */
const bookingSteps = [
    "Choose an online video call or a chamber visit",
    "Select first-time or follow-up consultation",
    "Enter Lagna and Rashi details and a WhatsApp number",
    "Pick a normal consultation or special services, with the total calculated instantly",
    "Book an open date and time slot from the calendar",
    "Receive the video call link on WhatsApp",
];
const bookingForms = ["Online Astrology", "Offline Astrology", "Vastu Kawach with Puja", "Reiki"];

/* ---- Student journey (dark banner) ---- */
const studentJourney = [
    { n: "01", title: "Admission", desc: "New or returning student admission, with previous payments on record" },
    { n: "02", title: "Batch Allocation", desc: "Placed into a course batch, with scheduling conflicts prevented" },
    { n: "03", title: "Fee Payment", desc: "Online, in instalments or in cash through the cashier" },
    { n: "04", title: "Learn", desc: "Watch the videos uploaded for their batch from the student dashboard" },
    { n: "05", title: "Certify", desc: "Exam fees tracked, certificates issued with a QR code to verify" },
];

/* ---- 06 Solution showcase ---- */
const solutionCards = [
    {
        title: "Special Services & Pricing",
        desc: "The admin adds, edits and disables services with custom prices. Customers tick the services they want and the total fee is calculated automatically, including an admin-editable ₹300 follow-up discount within three months.",
        badge: "Auto-Calculated Fees",
    },
    {
        title: "Articles & Knowledge Base",
        desc: "Free and paid articles on Vastu, Tantra, Kavach, Rudraksha, KP Horoscope, Palmistry, Numerology, Reiki, Kavach Puja and Remedies, with search and hashtags so readers find the right topic fast.",
        badge: "Search & Hashtags",
    },
    {
        title: "Online Store with Shipping",
        desc: "Product listings backed by inventory and warehouse management, third-party shipping with admin-selected providers, online payment or Cash on Delivery, and managed returns.",
        badge: "Online Payment & COD",
    },
];

const adminControls = [
    "Homepage content & customisation",
    "Consultation bookings & calendar",
    "Blocked dates & manual bookings",
    "Consultancy & service pricing",
    "Articles",
    "Courses, batches & branches",
    "Admissions & alumni",
    "Student payments & late fees",
    "Video uploads & access",
    "Certificates & exam fees",
    "Products & warehouse",
    "Orders & shipping",
    "Cashier & cash flow",
    "Website content & social links",
];

/* ---- 07 Payments ---- */
const paymentCards = [
    {
        title: "Online Payments & WhatsApp",
        points: ["Online fee payments", "Instalment plans", "Admin-editable fee structures", "Late fee configuration", "WhatsApp payment notifications", "Full payment history per student"],
    },
    {
        title: "Cashier & Cash Flow",
        points: ["Cash payments for student fees only", "Separate cashier login", "Cashier-managed cash collection", "Separate cash flow tracking", "Admin view of every payment", "Existing students enrol in new batches"],
    },
];

/* ---- 08 Responsive & delivery ---- */
const responsivePages = [
    "Homepage & Sidebar",
    "Consultancy",
    "Courses",
    "Student Corner",
    "Gallery",
    "Products",
    "Contact",
    "Student Dashboard",
    "Student & Payment Login",
];

const deliveryPlan = [
    { module: "Basic UI & functionality changes", days: 4 },
    { module: "Article search module", days: 7 },
    { module: "Fee payment, WhatsApp & cash flow", days: 14 },
    { module: "Product & e-commerce module", days: 45 },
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

function IconStar() {
    return (
        <svg className="h-4 w-4 text-amber-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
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

function SectionEyebrow({ n, children }: { n?: string; children: React.ReactNode }) {
    return (
        <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-widest text-[#9D174D]">
            {n && <span className="text-[#9297A3]">{n}</span>}
            {children}
        </p>
    );
}

function NumberedEyebrow({ n, children }: { n: string; children: React.ReactNode }) {
    return (
        <p className="flex items-center gap-2">
            <span className="rounded-md bg-pink-100 px-1.5 py-0.5 text-[11px] font-extrabold text-[#9D174D]">{n}</span>
            <span className="text-[11px] font-bold tracking-wide text-[#9297A3]">{children}</span>
        </p>
    );
}

const SECTION = "relative z-[1] mx-auto max-w-7xl px-4 sm:px-6 pt-14";

export default function Page() {
    const totalDays = deliveryPlan.reduce((sum, d) => sum + d.days, 0);

    return (
        <main
            className="min-h-screen bg-[#F7F6FD] bg-top bg-no-repeat pb-14 md:pb-20"
            style={{ backgroundImage: "url('/bg.png')", backgroundSize: "100% auto" }}
        >
            <CaseStudyEffects accentRgb="157, 23, 77" />

            {/* HERO */}
            <section className="relative z-[1] mx-auto max-w-7xl px-4 sm:px-6 pt-10">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="hero-in">
                        <p className="text-xs font-bold tracking-widest text-[#9D174D]">ASTROLOGY · E-LEARNING · E-COMMERCE CASE STUDY</p>
                        <h1 className="text-[#16151A] mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
                            Astrokama
                            <br />{" "}
                            Astrology Business
                            <br />{" "}
                            <span className="text-[#9D174D]">Platform</span>
                        </h1>
                        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#6E7180]">
                            How SM Solutions turned an astrology website into one platform for consultation booking,
                            astrology courses, student fees and an online store, all run from a single admin panel.
                        </p>

                        <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 text-sm sm:flex sm:gap-10">
                            <div>
                                <p className="eyebrow mb-1">Client</p>
                                <p className="font-semibold text-[#16151A]">Astrokama</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Industry</p>
                                <p className="font-semibold text-[#16151A]">Astrology &amp; Education</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Engagement</p>
                                <p className="font-semibold text-[#16151A]">Web, LMS &amp; E-commerce</p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                            <a
                                href={LIVE_URL}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="whitespace-nowrap rounded-full px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                                style={{ background: "#9D174D" }}
                            >
                                View Live Site ↗
                            </a>
                            <a
                                href="#systems"
                                className="whitespace-nowrap rounded-full border border-gray-300 bg-white px-5 sm:px-6 py-3 text-sm font-semibold text-[#33353F] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gray-50 active:translate-y-0"
                            >
                                Explore the Platform ↓
                            </a>
                        </div>
                    </div>

                    {/* Browser mockup */}
                    <div className="hero-in" style={{ animationDelay: "0.12s" }}>
                        <div className="overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-xl shadow-pink-950/10">
                            <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3">
                                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                <div className="mx-auto flex items-center gap-1.5 rounded-md bg-[#F1F1F5] px-4 py-1 text-[10px] text-[#9297A3]">
                                    <IconLock />
                                    astrokama / home
                                </div>
                            </div>
                            <div className="relative w-full" style={{ aspectRatio: "1891 / 817" }}>
                                <Image
                                    src="/case-studies/astrokama.jpg"
                                    alt="Astrokama homepage with the events banner, navigation and the Get Consultancy booking form"
                                    fill
                                    className="object-cover object-top"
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
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50">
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
                            What Astrokama needed, and the platform we built to run consultations, courses and sales in
                            one place.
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
                                    <p className={`text-sm font-bold ${m.accent ? "text-[#9D174D]" : "text-[#16151A]"}`}>{m.value}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 02 THREE SYSTEMS */}
            <section id="systems" className={`${SECTION} scroll-mt-24`}>
                <Reveal>
                    <SectionEyebrow n="02">THE PLATFORM</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Three Systems, One Website</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Consultations, learning and shopping each get a complete system, all sharing one website and one
                        admin panel.
                    </p>
                </Reveal>

                <div className="mt-7 grid gap-4 md:grid-cols-3">
                    {systems.map((s, i) => (
                        <Reveal key={s.n} delay={i * 90} className="section-card flex flex-col p-6">
                            <p className="text-2xl font-extrabold text-amber-500">{s.n}</p>
                            <p className="mt-3 text-lg font-bold leading-snug text-[#16151A]">{s.title}</p>
                            <p className="mt-1 text-[13px] leading-relaxed text-[#6E7180]">{s.desc}</p>
                            <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-5">
                                {s.points.map((p) => (
                                    <li key={p} className="flex items-start gap-2 text-[13px] text-[#4C4F5B]">
                                        <Check className="text-[#9D174D]" />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 MODULES */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="03">MODULES</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">10 Modules Behind the Platform</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Each part of the business has its own module, all managed from the same admin panel.
                    </p>
                </Reveal>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {modules.map((m, i) => (
                        <Reveal key={m.title} delay={(i % 5) * 60} className="section-card p-5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-pink-50 text-[12px] font-extrabold text-[#9D174D]">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className="mt-3 text-sm font-bold text-[#16151A]">{m.title}</p>
                            <p className="mt-1 text-[12px] leading-relaxed text-[#9297A3]">{m.desc}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 04 CHALLENGE / 05 BOOKING FLOW */}
            <section className={SECTION}>
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col">
                        <Reveal>
                            <NumberedEyebrow n="04">THE CHALLENGE</NumberedEyebrow>
                            <h2 className="mt-3 text-2xl font-extrabold text-[#16151A]">The Problem Statement</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                The practice had outgrown a website that could only present information.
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

                    <div id="booking" className="flex scroll-mt-24 flex-col">
                        <Reveal delay={80}>
                            <NumberedEyebrow n="05">CONSULTATION BOOKING</NumberedEyebrow>
                            <h2 className="mt-3 text-2xl font-extrabold text-[#16151A]">Booking in Six Steps</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                A guided form that collects everything the astrologer needs before the session.
                            </p>
                        </Reveal>

                        <Reveal delay={180} className="section-card flex-1 p-6 sm:p-7">
                            <ol className="space-y-3.5">
                                {bookingSteps.map((step, i) => (
                                    <li key={step} className="flex gap-3">
                                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold text-amber-400" style={{ background: "#3B0A2A" }}>
                                            {i + 1}
                                        </span>
                                        <p className="pt-0.5 text-[13px] leading-relaxed text-[#4C4F5B]">{step}</p>
                                    </li>
                                ))}
                            </ol>

                            <p className="mt-6 text-[11px] font-bold tracking-wide text-[#16151A]">SEPARATE FORMS FOR</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {bookingForms.map((f) => (
                                    <span key={f} className="rounded-full bg-pink-50 px-3 py-1.5 text-[11px] font-semibold text-[#9D174D]">
                                        {f}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-6 rounded-xl border border-amber-100 bg-amber-50 px-4 py-3 text-[12px] leading-relaxed text-amber-800">
                                The admin can block dates and time slots, book or override appointments manually, and see
                                pre-booked and booked slots at a glance.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* STUDENT JOURNEY (dark banner) */}
            <section className={SECTION}>
                <Reveal style={{ background: "#3B0A2A" }} className="rounded-2xl px-6 py-10 sm:px-12">
                    <p className="mb-3 text-[11px] font-bold tracking-widest text-amber-400">LEARNING MANAGEMENT SYSTEM</p>
                    <h2 className="text-2xl font-extrabold text-white sm:text-3xl">The Student Journey</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/55">
                        From admission to a verified certificate, every step of a student&rsquo;s course runs on the
                        platform.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
                        {studentJourney.map((s, i) => (
                            <Reveal key={s.n} delay={i * 80} className="relative pr-6">
                                <p className="text-2xl font-extrabold text-amber-400">{s.n}</p>
                                <p className="mt-3 text-sm font-bold text-white">{s.title}</p>
                                <p className="mt-1 text-[12px] leading-relaxed text-white/50">{s.desc}</p>
                                {i < studentJourney.length - 1 && (
                                    <span className="absolute right-3 top-2 hidden text-xl text-white/25 lg:block" aria-hidden="true">
                                        →
                                    </span>
                                )}
                            </Reveal>
                        ))}
                    </div>
                </Reveal>
            </section>

            {/* 06 SOLUTION SHOWCASE */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="06">SOLUTION SHOWCASE</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Everything the Practice Needs</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Services, content and products that customers use, with full control for the admin behind each one.
                    </p>
                </Reveal>

                <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col gap-6">
                        {solutionCards.map((c, i) => (
                            <Reveal key={c.title} delay={i * 100} className="section-card flex-1 p-6">
                                <p className="text-xl font-bold text-[#16151A]">{c.title}</p>
                                <p className="mt-2 text-[15px] leading-relaxed text-[#6E7180]">{c.desc}</p>
                                <span className="mt-4 inline-block rounded-full bg-pink-50 px-3 py-1 text-[11px] font-bold text-[#9D174D]">
                                    {c.badge}
                                </span>
                            </Reveal>
                        ))}
                    </div>

                    <Reveal delay={120} className="section-card flex h-full flex-col overflow-hidden">
                        <div className="flex items-center justify-between gap-3 border-b border-gray-100 px-5 py-4">
                            <p className="text-[11px] font-bold tracking-widest text-[#9D174D]">ADMIN PANEL CONTROLS</p>
                            <span className="rounded-full bg-amber-50 px-3 py-1 text-[10px] font-bold text-amber-700">
                                Central Control
                            </span>
                        </div>
                        <ul className="grid flex-1 content-start gap-x-4 gap-y-3 p-5 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                            {adminControls.map((f) => (
                                <li key={f} className="flex items-start gap-2 text-[13px] text-[#4C4F5B]">
                                    <Check />
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>

            {/* 07 PAYMENTS */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="07">FEES &amp; PAYMENTS</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Built for How Students Pay</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Online, in instalments or in cash, every payment is recorded in one place and visible to the admin.
                    </p>
                </Reveal>

                <div className="mt-7 grid gap-6 lg:grid-cols-2">
                    {paymentCards.map((card, i) => (
                        <Reveal key={card.title} delay={i * 120} className="section-card p-6">
                            <p className="mb-4 text-[11px] font-bold tracking-widest text-[#9297A3]">{card.title.toUpperCase()}</p>
                            <ul className="grid gap-3 sm:grid-cols-2">
                                {card.points.map((p) => (
                                    <li key={p} className="flex items-start gap-2 rounded-lg bg-[#F7F7FA] px-3 py-2.5 text-[12px] font-medium text-[#4C4F5B]">
                                        <Check />
                                        {p}
                                    </li>
                                ))}
                            </ul>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 08 RESPONSIVE & DELIVERY PLAN */}
            <section className={SECTION}>
                <Reveal className="section-card p-6 sm:p-8">
                    <SectionEyebrow n="08">RESPONSIVE DESIGN &amp; DELIVERY</SectionEyebrow>
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr]">
                        <div>
                            <h2 className="text-2xl font-extrabold leading-tight text-[#16151A]">
                                Works on Every Screen,
                                <br />{" "}
                                Delivered in Stages
                            </h2>
                            <p className="mt-3 max-w-sm text-[13px] leading-relaxed text-[#6E7180]">
                                Every key page was rebuilt for desktop and mobile, with the sidebar reorganised into tabs
                                on small screens.
                            </p>
                            <div className="mt-6 flex flex-wrap gap-2">
                                {responsivePages.map((p) => (
                                    <span key={p} className="rounded-full bg-[#F1F1F5] px-3 py-1.5 text-[11px] font-semibold text-[#4C4F5B]">
                                        {p}
                                    </span>
                                ))}
                            </div>
                        </div>

                        <div className="rounded-2xl bg-[#F7F7FA] p-5 sm:p-6">
                            <p className="text-sm font-extrabold text-[#16151A]">Delivery Plan</p>
                            <div className="mt-4 space-y-4">
                                {deliveryPlan.map((d) => (
                                    <div key={d.module}>
                                        <div className="flex items-baseline justify-between gap-3">
                                            <p className="text-[13px] font-medium text-[#4C4F5B]">{d.module}</p>
                                            <p className="shrink-0 text-[13px] font-extrabold text-[#9D174D]">{d.days} days</p>
                                        </div>
                                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white">
                                            <div
                                                className="h-full rounded-full bg-gradient-to-r from-[#9D174D] to-amber-500"
                                                style={{ width: `${(d.days / totalDays) * 100}%` }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="mt-5 flex items-baseline justify-between border-t border-gray-200 pt-4">
                                <p className="text-[13px] font-bold text-[#16151A]">Total</p>
                                <p className="text-lg font-extrabold text-[#16151A]">{totalDays} working days</p>
                            </div>
                        </div>
                    </div>
                </Reveal>
            </section>

            {/* CTA */}
            <section className={SECTION}>
                <Reveal style={{ background: "#3B0A2A" }} className="relative flex min-h-[260px] flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl px-6 py-10 sm:flex-row sm:items-center sm:px-12">
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
                            Ready to run your practice online?
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                            Let&apos;s build a platform for your bookings, courses, payments and products, all managed
                            from one admin panel.
                        </p>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full bg-amber-500 px-6 py-3 text-sm font-semibold text-[#3B0A2A] shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-amber-400 active:translate-y-0"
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
