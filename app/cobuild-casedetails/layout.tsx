import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Co Build Case Study – Real Estate Investment Platform & Simulator",
  "How SM Solutions built Co Build, a bilingual English and Arabic real estate investment platform with invite-only access, project discovery, an investment simulator and an admin panel.",
  "/cobuild-casedetails",
  [
    "Co Build case study",
    "COBUILD simulator",
    "real estate investment platform development",
    "proptech web app",
    "Arabic English web app",
    "investment dashboard development",
  ]
);

export default function CoBuildCaseDetailsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
