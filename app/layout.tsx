import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { firm } from "@/data/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap"
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap"
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ankurchoukseyassociates.com"),
  title: {
    default: "Ankur Chouksey & Associates | CA & CS Advisory Firm in Bhopal",
    template: "%s | Ankur Chouksey & Associates"
  },
  description:
    "Premium CA and CS advisory firm in Bhopal for ROC filing, GST, taxation, company incorporation, LLP compliance, annual compliance, and corporate governance.",
  keywords: [
    "CA Firm in Bhopal",
    "Company Secretary in Bhopal",
    "ROC Filing in Bhopal",
    "GST Consultant in Bhopal",
    "LLP Registration",
    "Private Limited Incorporation",
    "Annual Compliance Services"
  ],
  openGraph: {
    title: "Ankur Chouksey & Associates",
    description: "Premium CA and CS advisory for modern businesses in Bhopal.",
    url: "https://ankurchoukseyassociates.com",
    siteName: "Ankur Chouksey & Associates",
    locale: "en_IN",
    type: "website"
  }
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: firm.name,
  description: "Chartered Accountant and Company Secretary advisory firm in Bhopal.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bhopal",
    addressRegion: "Madhya Pradesh",
    addressCountry: "IN"
  },
  telephone: firm.phone,
  email: firm.email,
  areaServed: "India",
  serviceType: [
    "ROC Filing",
    "GST Services",
    "Taxation Advisory",
    "Company Incorporation",
    "LLP Compliance",
    "Annual Compliance"
  ]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${manrope.variable}`}>
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }} />
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
