import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_URL } from "@/lib/page-metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
  // The site is designed for a light theme only; stop browsers/OS dark mode
  // from darkening form controls, scrollbars and the page background.
  colorScheme: "only light",
};

// Default metadata, used as-is by the home page and inherited by every route.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  title: {
    default: "SM Solutions | Digital Strategy, Design & Technology",
    template: "%s | SM Solutions",
  },
  description:
    "SM Solutions helps ambitious businesses grow with digital strategy, user experience, web and app development, and performance marketing.",
  keywords: [
    "SM Solutions",
    "digital strategy",
    "web development",
    "mobile app development",
    "UI/UX design",
    "digital marketing",
    "e-commerce development",
    "digital agency India",
  ],
  alternates: { canonical: "/" },
  formatDetection: { telephone: false, email: false, address: false },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    siteName: "SM Solutions",
    locale: "en_IN",
    url: "/",
    title: "SM Solutions | Digital Strategy, Design & Technology",
    description:
      "Digital strategy, user experience, engineering and growth solutions for ambitious businesses.",
  },
  twitter: {
    card: "summary",
    title: "SM Solutions | Digital Strategy, Design & Technology",
    description:
      "Digital strategy, user experience, engineering and growth solutions for ambitious businesses.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="font-sans text-[#16151A] antialiased min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}