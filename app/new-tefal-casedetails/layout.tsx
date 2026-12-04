import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Tefal India Case Study – Homepage UI & Product Discovery",
  "How SM Solutions designed Tefal India's e-commerce homepage: a clean header with product search, a promotional hero banner, interactive category cards and always-on support options.",
  "/new-tefal-casedetails",
  [
    "Tefal India case study",
    "e-commerce homepage design",
    "product category UI",
    "e-commerce UX design",
    "product discovery",
  ]
);

export default function NewTefalCaseDetailsLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
