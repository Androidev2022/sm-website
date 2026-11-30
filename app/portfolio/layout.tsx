import { createPageMetadata } from "@/lib/page-metadata";

export const metadata = createPageMetadata(
  "Portfolio",
  "Explore selected websites, digital products, brand experiences and creative work delivered by SM Solutions.",
  "/portfolio",
  ["portfolio", "website design portfolio", "branding and creative work", "mobile app projects"]
);

export default function PortfolioLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
