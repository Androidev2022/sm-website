import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "UFS Case Study – Construction Site Operations Platform",
  "How SM Solutions built UFS, a web and React Native mobile platform that replaces Excel, WhatsApp and manual reporting with one system for CRM, projects, sites, safety and dashboards.",
  "/ufs-casedetails",
  [
    "UFS case study",
    "construction project management software",
    "site operations platform",
    "daily progress report app",
    "construction safety app",
    "Laravel React Native development",
  ]
);

export default function UfsCaseDetailsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
