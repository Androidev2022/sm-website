import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Astrokama Case Study – Astrology Consultation, Courses & Store Platform",
  "How SM Solutions turned Astrokama's astrology website into one platform for consultation booking, astrology courses and student management, fee payments and an online store.",
  "/astrokama-casedetails",
  [
    "Astrokama case study",
    "astrology website development",
    "astrology consultation booking system",
    "astrology course LMS",
    "student fee management system",
    "astrology e-commerce website",
  ]
);

export default function AstrokamaCaseDetailsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
