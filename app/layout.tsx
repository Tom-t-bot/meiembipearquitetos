import type { Metadata } from "next";
import { Sora, Archivo } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { studio } from "@/content/studio";
import "./globals.css";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: studio.name,
  description: studio.tagline,
  address: studio.contact.address,
  email: studio.contact.email,
  url: `https://${studio.domain}`,
  areaServed: "Palhoça, SC",
};

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(`https://${studio.domain}`),
  title: {
    default: "Meiembipe Arquitetos",
    template: "%s | Meiembipe Arquitetos",
  },
  description: "Meiembipe: Arquitetura que nasce da natureza.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sora.variable} ${archivo.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col font-sans">
        {/* Runs before paint so the theme is correct on first render — no
            flash of the wrong background on load. Light is always the
            default regardless of OS preference; dark only applies once the
            visitor has explicitly toggled it via ThemeToggle. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(localStorage.getItem('theme')==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
