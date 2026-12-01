"use client";

import Image from "next/image";
import { CaseStudyEffects, Reveal } from "@/components/CaseStudyEffects";
import { WHATSAPP_URL } from "@/lib/contact";

const ACCENT = "#2563EB";

/* ---- Key figures (scope facts, not results) ---- */
const stats = [
    { value: "13", label: "Core Modules", sub: "CRM to dashboards" },
    { value: "14", label: "User Roles", sub: "Role-based access" },
    { value: "2", label: "Platforms", sub: "Web panel + mobile app" },
    { value: "3", label: "Field Roles", sub: "On the mobile app" },
    { value: "1", label: "Central System", sub: "Replacing Excel & WhatsApp" },
];

/* ---- 01 Executive Summary ---- */
const execSummary = {
    heading: "One Platform for the Entire Construction Workflow",
    body: "UFS is an integrated construction project management and site operations platform that digitises the whole business workflow, from lead management and quotations to project execution and site monitoring. Before UFS, this work ran on Excel sheets, WhatsApp groups, manual reports and constant follow-up calls.",
    body2:
        "We designed and built a web-based admin and management panel together with a React Native mobile app for field teams. Together they centralise CRM, projects and sites, task allocation, daily progress reports, attendance, material shortages, safety checklists, issue tracking, documents, notifications and real-time dashboards.",
    meta: [
        { label: "Platforms", value: "Web Panel + Mobile App" },
        { label: "Web Admin", value: "Laravel" },
        { label: "Mobile App", value: "React Native" },
        { label: "Current Scope", value: "Phase 1A", accent: true },
    ],
};

/* ---- 02 Platform modules ---- */
const modules = [
    { title: "CRM & Lead Management", desc: "Lead creation, assignment, follow-ups and full lead history." },
    { title: "Quotation Management", desc: "Product-wise quotes, pricing, revisions and approval status." },
    { title: "Project Management", desc: "Projects, client details, PO information, timelines and assignments." },
    { title: "Site Management", desc: "Sites, site assignments, contractors and installation progress." },
    { title: "Task Management", desc: "Assignments, deadlines, priorities, comments and status tracking." },
    { title: "Daily Progress Reports", desc: "Site activity, progress, workforce, materials, delays and photos." },
    { title: "Attendance & Workforce", desc: "Daily labour reporting with planned vs actual deployment." },
    { title: "Material Shortages", desc: "Shortage requests, tracking and resolution." },
    { title: "Issues & Escalations", desc: "Site issues and hindrances with severity, evidence and resolution." },
    { title: "Daily Safety Checklist", desc: "PPE, work area, installation safety, TBT and work permits." },
    { title: "Dashboards & Reports", desc: "Executive, sales and operations dashboards with performance reports." },
    { title: "Notifications", desc: "Mobile push notifications, web alerts and email notifications." },
    { title: "Documents & Attachments", desc: "Central storage for project, site, task, quote and report files." },
];

/* ---- 03 Problem Statement ---- */
const problemStatement = [
    {
        title: "Excel-Based Tracking",
        desc: "Leads, quotations, projects and site progress lived in separate spreadsheets that were hard to keep current and impossible to see in one place.",
    },
    {
        title: "Updates Lost in WhatsApp",
        desc: "Site progress, issues and shortages were shared in chat groups, so information was scattered, unsearchable and easy to miss.",
    },
    {
        title: "Manual Reporting & Follow-ups",
        desc: "Daily reports were compiled by hand and teams chased updates by phone, slowing decisions and leaving management without real-time visibility.",
    },
];

/* ---- 04 Users & Roles ---- */
const webRoles = [
    "Super Admin",
    "Managing Director",
    "COO",
    "Business Development Head",
    "Sales Coordinator & Sales Team",
    "Senior Project Coordinator",
    "Project Coordinator",
    "Operations Head / PMO",
    "Procurement",
    "Accounts",
];
const mobileRoles = ["Site In-Charge", "Site Supervisor", "Safety Officer"];

/* ---- Workflow (dark banner) ---- */
const workflow = [
    { n: "01", title: "Operations Head / PMO", desc: "Assigns projects to Project Coordinators" },
    { n: "02", title: "Project Coordinator", desc: "Assigns Site In-Charges and daily tasks" },
    { n: "03", title: "Site In-Charge / Supervisor", desc: "Reports site activity, progress, workforce and issues" },
    { n: "04", title: "Central Reporting", desc: "Management gets live operational visibility through dashboards" },
];

/* ---- 06 Solution Showcase ---- */
const solutionCards = [
    {
        title: "Web Admin & Management Panel",
        desc: "A Laravel panel for management, sales, project and operations teams: CRM, quotations, projects, sites, tasks and role-based dashboards that roll up every region into one view.",
        badge: "10 Office Roles",
    },
    {
        title: "Field Mobile App",
        desc: "A React Native app for site teams to submit daily progress, attendance, shortages, issues and safety checklists, with photo evidence, invoice and GRN uploads straight from site.",
        badge: "Built for Site Teams",
    },
];

const mobileFeatures = [
    "Login & profile management",
    "Assigned sites",
    "Daily progress reporting",
    "Attendance & labour reporting",
    "Material shortage reporting",
    "Site issues & escalations",
    "Daily safety checklist",
    "Task management",
    "Progress & safety evidence uploads",
    "Invoice & GRN uploads",
    "Push notifications",
];

/* ---- 07 Before vs After ---- */
const visualCompare = {
    before: {
        label: "BEFORE (MANUAL PROCESS)",
        items: ["Excel sheets", "WhatsApp groups", "Paper reports", "Phone follow-ups"],
        note: "Information was scattered across tools, reports took hours to compile, and management had no live picture of sites.",
    },
    after: {
        label: "AFTER (UFS PLATFORM)",
        tag: "ONE SOURCE OF TRUTH",
        items: [
            { name: "Live Dashboards", sub: "Executive, sales & ops" },
            { name: "Digital DPRs", sub: "With site photos" },
            { name: "Task Tracking", sub: "Owners & deadlines" },
            { name: "Safety Checklists", sub: "Daily & documented" },
        ],
        note: "Every lead, project, site and report lives in one system, with role-based access and instant notifications.",
    },
};

/* ---- 08 Technology & scope ---- */
const techStack = [
    { title: "Laravel", desc: "Web admin & management panel" },
    { title: "React Native", desc: "Mobile app for field teams" },
    { title: "Backend & APIs", desc: "Shared API for web and mobile" },
    { title: "RBAC", desc: "Role-based access control" },
    { title: "Database & Files", desc: "Data, document & file management" },
    { title: "Push Notifications", desc: "Google push, web alerts & email" },
];

const phase1A = [
    "CRM & quotations",
    "Projects, sites & tasks",
    "Daily progress reports",
    "Workforce & attendance",
    "Material shortages",
    "Issues & escalations",
    "Daily safety checklists",
    "Dashboards, reports & notifications",
];

const phase1B = [
    "Advanced safety audits",
    "NCR management",
    "CAPA tracking",
    "Advanced approval workflows",
    "Productivity scoring & leaderboards",
    "Advanced escalation engine",
    "Detailed 34-stage project lifecycle",
    "Procurement, fabrication & dispatch",
    "Offline mobile sync",
    "Client portal",
    "Workflow automation",
    "Old data import",
];

/* ---- Icons ---- */
function Check() {
    return (
        <svg className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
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

function IconLayers() {
    return (
        <svg className="h-4 w-4 text-blue-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 3l9 5-9 5-9-5 9-5z" />
            <path d="M3 13l9 5 9-5" />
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
        <p className="mb-3 flex items-center gap-2 text-[11px] font-bold tracking-widest text-blue-600">
            {n && <span className="text-[#9297A3]">{n}</span>}
            {children}
        </p>
    );
}

function NumberedEyebrow({ n, children }: { n: string; children: React.ReactNode }) {
    return (
        <p className="flex items-center gap-2">
            <span className="rounded-md bg-blue-100 px-1.5 py-0.5 text-[11px] font-extrabold text-blue-600">{n}</span>
            <span className="text-[11px] font-bold tracking-wide text-[#9297A3]">{children}</span>
        </p>
    );
}

const SECTION = "relative z-[1] mx-auto max-w-[1800px] px-5 sm:px-6 lg:px-1 pt-14";

export default function Page() {
    return (
        <main
            className="min-h-screen bg-[#F7F6FD] bg-top bg-no-repeat pb-14 md:pb-20"
            style={{ backgroundImage: "url('/bg.png')", backgroundSize: "100% auto" }}
        >
            <CaseStudyEffects accentRgb="37, 99, 235" />

            {/* HERO */}
            <section className="relative z-[1] mx-auto max-w-[1800px] px-5 sm:px-6 lg:px-1 pt-10">
                <div className="grid gap-10 md:grid-cols-2 md:items-center">
                    <div className="hero-in">
                        <p className="text-xs font-bold tracking-widest text-blue-600">WEB &amp; MOBILE APP CASE STUDY</p>
                        <h1 className="text-[#16151A] mt-3 text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
                            UFS Construction
                            <br />{" "}
                            Site Operations
                            <br />{" "}
                            <span className="text-blue-600">Platform</span>
                        </h1>
                        <p className="mt-5 max-w-md text-[15px] leading-relaxed text-[#6E7180]">
                            How SM Solutions replaced Excel sheets, WhatsApp updates and manual reporting with one web
                            and mobile platform that runs UFS from first lead to final site report.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-sm">
                            <div>
                                <p className="eyebrow mb-1">Client</p>
                                <p className="font-semibold text-[#16151A]">UFS</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Industry</p>
                                <p className="font-semibold text-[#16151A]">Construction</p>
                            </div>
                            <div>
                                <p className="eyebrow mb-1">Engagement</p>
                                <p className="font-semibold text-[#16151A]">Web &amp; App Development</p>
                            </div>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
                            <a
                                href="#modules"
                                className="whitespace-nowrap rounded-full bg-blue-600 px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 hover:bg-blue-700 active:translate-y-0"
                            >
                                Explore the Modules ↓
                            </a>
                            <a
                                href="#workflow"
                                className="whitespace-nowrap rounded-full border border-gray-300 bg-white px-5 sm:px-6 py-3 text-sm font-semibold text-[#33353F] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-gray-50 active:translate-y-0"
                            >
                                See the Workflow ⧉
                            </a>
                        </div>
                    </div>

                    {/* Browser mockup */}
                    <div className="hero-in" style={{ animationDelay: "0.12s" }}>
                        <div className="overflow-hidden rounded-2xl border border-gray-200/70 bg-white shadow-xl shadow-blue-900/10">
                            <div className="flex items-center gap-1.5 border-b border-gray-100 px-4 py-3">
                                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                                <div className="mx-auto flex items-center gap-1.5 rounded-md bg-[#F1F1F5] px-4 py-1 text-[10px] text-[#9297A3]">
                                    <IconLock />
                                    ufs / management-dashboard
                                </div>
                            </div>
                            <div className="relative w-full" style={{ aspectRatio: "1885 / 805" }}>
                                <Image
                                    src="/case-studies/ufs.png"
                                    alt="UFS management dashboard showing pipeline value, won revenue, lead time, win rate and on-time delivery"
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
                                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-50">
                                    <IconLayers />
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
                            What UFS needed, and the platform we designed to run its sales, projects and sites in one
                            place.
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
                                    <p className={`text-sm font-bold ${m.accent ? "text-blue-600" : "text-[#16151A]"}`}>{m.value}</p>
                                </div>
                            ))}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 02 PLATFORM MODULES */}
            <section id="modules" className={`${SECTION} scroll-mt-24`}>
                <Reveal>
                    <SectionEyebrow n="02">THE PLATFORM</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">13 Modules, One System</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        Every step of UFS&rsquo;s operations, from the first enquiry to the daily site report, now has a
                        dedicated module.
                    </p>
                </Reveal>

                <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {modules.map((m, i) => (
                        <Reveal key={m.title} delay={(i % 4) * 60} className="section-card p-5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-[12px] font-extrabold text-blue-600">
                                {String(i + 1).padStart(2, "0")}
                            </span>
                            <p className="mt-3 text-sm font-bold text-[#16151A]">{m.title}</p>
                            <p className="mt-1 text-[12px] leading-relaxed text-[#9297A3]">{m.desc}</p>
                        </Reveal>
                    ))}
                </div>
            </section>

            {/* 03 CHALLENGE / 04 USERS & ROLES */}
            <section className={SECTION}>
                <div className="grid gap-6 lg:grid-cols-2">
                    <div className="flex flex-col">
                        <Reveal>
                            <NumberedEyebrow n="03">THE CHALLENGE</NumberedEyebrow>
                            <h2 className="mt-3 text-2xl font-extrabold text-[#16151A]">The Problem Statement</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                UFS&rsquo;s operations were growing faster than the tools used to run them.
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

                    <div className="flex flex-col">
                        <Reveal delay={80}>
                            <NumberedEyebrow n="04">USERS &amp; ROLES</NumberedEyebrow>
                            <h2 className="mt-3 text-2xl font-extrabold text-[#16151A]">Built Around Every Team</h2>
                            <p className="mt-2 mb-6 max-w-md text-[13px] leading-relaxed text-[#6E7180]">
                                Role-based access gives each person exactly the tools and data their job needs.
                            </p>
                        </Reveal>

                        <Reveal delay={180} className="section-card flex-1 p-6 sm:p-7">
                            <p className="flex items-center gap-2 text-[11px] font-bold tracking-wide text-[#16151A]">
                                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                                WEB APPLICATION
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {webRoles.map((r) => (
                                    <span key={r} className="rounded-full bg-[#F1F1F5] px-3 py-1.5 text-[11px] font-semibold text-[#4C4F5B]">
                                        {r}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-6 flex items-center gap-2 text-[11px] font-bold tracking-wide text-[#16151A]">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                                MOBILE APPLICATION
                            </p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {mobileRoles.map((r) => (
                                    <span key={r} className="rounded-full bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700">
                                        {r}
                                    </span>
                                ))}
                            </div>

                            <p className="mt-6 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3 text-[12px] leading-relaxed text-blue-700">
                                A separate web-only <strong>Safety Auditor</strong> role handles the dedicated safety
                                audit workflow.
                            </p>
                        </Reveal>
                    </div>
                </div>
            </section>

            {/* WORKFLOW (dark banner) */}
            <section id="workflow" className={`${SECTION} scroll-mt-24`}>
                <Reveal className="rounded-2xl bg-[#0A0E1A] px-6 py-10 sm:px-12">
                    <p className="mb-3 text-[11px] font-bold tracking-widest text-blue-400">05 · BUSINESS WORKFLOW</p>
                    <h2 className="text-2xl font-extrabold text-white sm:text-3xl">The Project Execution Hierarchy</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-white/50">
                        How work flows through UFS, from project assignment in the office to live reporting from site.
                    </p>

                    <div className="mt-10 grid grid-cols-1 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
                        {workflow.map((w, i) => (
                            <Reveal key={w.n} delay={i * 80} className="relative pr-6">
                                <p className="text-2xl font-extrabold text-blue-400">{w.n}</p>
                                <p className="mt-3 text-sm font-bold text-white">{w.title}</p>
                                <p className="mt-1 text-[12px] leading-relaxed text-white/45">{w.desc}</p>
                                {i < workflow.length - 1 && (
                                    <span className="absolute right-4 top-2 hidden text-xl text-white/25 lg:block" aria-hidden="true">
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
                    <h2 className="text-2xl font-extrabold text-[#16151A]">Two Apps, One Connected System</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        The office and the field work from the same live data, each with an interface built for how
                        they work.
                    </p>
                </Reveal>

                <div className="mt-7 grid items-stretch gap-6 lg:grid-cols-[1.2fr_1fr]">
                    <div className="flex flex-col gap-6">
                        {solutionCards.map((c, i) => (
                            <Reveal key={c.title} delay={i * 100} className="section-card flex-1 p-6">
                                <p className="text-xl font-bold text-[#16151A]">{c.title}</p>
                                <p className="mt-2 text-[15px] leading-relaxed text-[#6E7180]">{c.desc}</p>
                                <span className="mt-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold text-blue-600">
                                    {c.badge}
                                </span>
                            </Reveal>
                        ))}
                    </div>

                    {/* Mobile app feature list styled as a phone screen */}
                    <Reveal delay={120} className="section-card flex h-full flex-col overflow-hidden">
                        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                            <p className="text-[11px] font-bold tracking-widest text-blue-600">MOBILE APP · FIELD TEAMS</p>
                            <span className="rounded-full bg-emerald-50 px-3 py-1 text-[10px] font-bold text-emerald-600">
                                React Native
                            </span>
                        </div>
                        <ul className="grid flex-1 content-start gap-x-4 gap-y-3 p-5 sm:grid-cols-2">
                            {mobileFeatures.map((f) => (
                                <li key={f} className="flex items-start gap-2 text-[13px] text-[#4C4F5B]">
                                    <Check />
                                    {f}
                                </li>
                            ))}
                        </ul>
                    </Reveal>
                </div>
            </section>

            {/* 07 BEFORE VS AFTER */}
            <section className={SECTION}>
                <Reveal>
                    <SectionEyebrow n="07">BEFORE VS AFTER</SectionEyebrow>
                    <h2 className="text-2xl font-extrabold text-[#16151A]">From Scattered Tools to One Platform</h2>
                    <p className="mt-3 max-w-lg text-[13px] leading-relaxed text-[#6E7180]">
                        How day-to-day operations changed once everything moved into UFS.
                    </p>
                </Reveal>

                <div className="mt-7 grid gap-6 lg:grid-cols-2">
                    <Reveal className="section-card p-6">
                        <p className="mb-4 text-[11px] font-bold tracking-widest text-[#9297A3]">{visualCompare.before.label}</p>
                        <div className="mb-4 rounded-xl border border-gray-100 bg-white p-5">
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                                {visualCompare.before.items.map((item) => (
                                    <div key={item} className="flex h-14 items-center justify-center rounded-lg bg-gray-100 px-2 text-center">
                                        <span className="text-[11px] font-medium text-gray-400">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-start gap-2 rounded-xl border border-rose-100 bg-rose-50 px-4 py-3 text-[12px] leading-relaxed text-rose-500">
                            <span>⚠️</span>
                            {visualCompare.before.note}
                        </div>
                    </Reveal>

                    <Reveal delay={120} className="section-card p-6">
                        <div className="mb-4 flex items-center justify-between gap-3">
                            <p className="text-[11px] font-bold tracking-widest text-[#9297A3]">{visualCompare.after.label}</p>
                            <span className="text-[11px] font-bold tracking-wide text-blue-600">{visualCompare.after.tag}</span>
                        </div>
                        <div className="mb-4 rounded-xl border border-gray-100 p-5">
                            <div className="grid grid-cols-2 gap-3">
                                {visualCompare.after.items.map((item) => (
                                    <div key={item.name} className="flex items-center gap-2.5 rounded-lg bg-[#F7F7FA] p-2.5 transition-colors duration-300 hover:bg-[#EFEFF7]">
                                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-blue-50">
                                            <IconLayers />
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-[11px] font-bold leading-tight text-[#16151A]">{item.name}</p>
                                            <p className="text-[10px] text-[#9297A3]">{item.sub}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="flex items-start gap-2 rounded-xl border border-emerald-100 bg-emerald-50 px-4 py-3 text-[12px] leading-relaxed text-emerald-600">
                            <span>✅</span>
                            {visualCompare.after.note}
                        </div>
                    </Reveal>
                </div>
            </section>

            {/* 08 TECHNOLOGY & SCOPE */}
            <section className={SECTION}>
                <Reveal className="section-card p-6 sm:p-8">
                    <SectionEyebrow n="08">TECHNOLOGY &amp; SCOPE</SectionEyebrow>
                    <div className="grid gap-8 lg:grid-cols-[0.9fr_1.4fr]">
                        <div>
                            <h2 className="text-2xl font-extrabold leading-tight text-[#16151A]">
                                Built to Scale
                                <br />{" "}
                                in Phases
                            </h2>
                            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-[#6E7180]">
                                A shared backend powers both apps. Phase 1A replaces the manual processes first, and
                                Phase 1B adds advanced workflows on the same foundation.
                            </p>

                            <div className="mt-7 grid grid-cols-2 gap-3">
                                {techStack.map((t) => (
                                    <div key={t.title} className="rounded-xl border border-gray-100 px-4 py-3 transition-all duration-300 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-sm">
                                        <p className="text-[13px] font-extrabold text-[#16151A]">{t.title}</p>
                                        <p className="mt-0.5 text-[11px] leading-snug text-[#9297A3]">{t.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <div className="rounded-2xl bg-blue-50/70 p-5">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-extrabold text-[#16151A]">Phase 1A</p>
                                    <span className="rounded-full bg-blue-600 px-2.5 py-1 text-[10px] font-bold text-white">CURRENT SCOPE</span>
                                </div>
                                <ul className="mt-4 space-y-2.5">
                                    {phase1A.map((p) => (
                                        <li key={p} className="flex items-start gap-2 text-[12px] text-[#4C4F5B]">
                                            <Check />
                                            {p}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                            <div className="rounded-2xl bg-[#F7F7FA] p-5">
                                <div className="flex items-center justify-between">
                                    <p className="text-sm font-extrabold text-[#16151A]">Phase 1B</p>
                                    <span className="rounded-full bg-gray-200 px-2.5 py-1 text-[10px] font-bold text-[#4C4F5B]">ROADMAP</span>
                                </div>
                                <ul className="mt-4 space-y-2.5">
                                    {phase1B.map((p) => (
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
                <Reveal className="relative flex min-h-[260px] flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-[#0A0E1A] px-6 py-10 sm:flex-row sm:items-center sm:px-12">
                    <div className="max-w-xl">
                        <h3 className="text-2xl font-extrabold uppercase leading-tight text-white sm:text-3xl">
                            Still running operations on spreadsheets?
                        </h3>
                        <p className="mt-3 text-sm leading-relaxed text-white/60 sm:text-[15px]">
                            Let&apos;s build a web and mobile platform that gives your team one place to work and your
                            management real-time visibility.
                        </p>
                        <a
                            href={WHATSAPP_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white shadow-md transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
                            style={{ background: ACCENT }}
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
