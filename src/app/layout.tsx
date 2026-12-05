import type { Metadata } from "next";
import { Manrope, DM_Serif_Display } from "next/font/google";
import GlassNavbar from "@/components/GlassNavbar";
import Footer from "@/components/Footer";
import { company } from "@/config/company";
import "./globals.css";
const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const serif = DM_Serif_Display({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});
export const metadata: Metadata = {
  metadataBase: new URL(
    company.website || `https://${process.env.VERCEL_URL || "localhost:3000"}`,
  ),
  title: {
    default: "Greensolve — Sustainable Innovation",
    template: "%s | Greensolve",
  },
  description:
    "Sustainability-led enterprise, currently focused on Construction Project Management. Responsible development. Lasting value.",
  robots:
    process.env.PUBLIC_LAUNCH === "true"
      ? { index: true, follow: true }
      : { index: false, follow: false },
  icons: { icon: "/brand/favicon.svg", apple: "/brand/apple-touch-icon.png" },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.name,
    slogan: company.tagline,
    ...(company.website ? { url: company.website } : {}),
  };
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${sans.variable} ${serif.variable}`}
    >
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <GlassNavbar />
        <main id="main-content">{children}</main>
        <Footer />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
          }}
        />
      </body>
    </html>
  );
}
