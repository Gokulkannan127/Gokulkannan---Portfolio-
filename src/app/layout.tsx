import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#070A0F",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  verification: {
    google: "2SGaKxb4nvjnNSYbEpMGIPuLfNFO_OONZ9t68DwHGyA",
  },
  title: "Gokulkannan S | Python Developer & Data Analysis Enthusiast",
  description:
    "Portfolio of Gokulkannan S, a B.Tech Artificial Intelligence and Data Science student focused on Python development, data analysis, and practical software projects.",
  keywords: [
    "Gokulkannan S",
    "Python Developer",
    "Data Analyst",
    "Data Analysis Enthusiast",
    "Artificial Intelligence and Data Science",
    "Pandas",
    "NumPy",
    "Matplotlib",
    "Adithya Institute of Technology",
    "Namakkal",
    "Tamil Nadu",
  ],
  authors: [{ name: "Gokulkannan S", url: "https://github.com/Gokulkannan127" }],
  creator: "Gokulkannan S",
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "profile",
    locale: "en_US",
    url: "https://github.com/Gokulkannan127",
    title: "Gokulkannan S | Python Developer & Data Analysis Enthusiast",
    description:
      "Portfolio of Gokulkannan S, a B.Tech Artificial Intelligence and Data Science student focused on Python development, data analysis, and practical software projects.",
    siteName: "Gokulkannan S Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gokulkannan S | Python Developer & Data Analysis Enthusiast",
    description:
      "Portfolio of Gokulkannan S, a B.Tech Artificial Intelligence and Data Science student focused on Python development, data analysis, and practical software projects.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Gokulkannan S",
    jobTitle: "Python Developer | Data Analysis Enthusiast",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Komarapalayam, Namakkal",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    email: "mailto:gokulkannansiva7@gmail.com",
    telephone: "+919025769343",
    url: "https://github.com/Gokulkannan127",
    sameAs: [
      "https://github.com/Gokulkannan127",
      "https://www.linkedin.com/in/gokulkannan-s-82903a306",
    ],
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Adithya Institute of Technology, Anna University",
    },
    knowsAbout: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Analysis",
      "Data Visualization",
      "Flask",
      "MySQL",
      "HTML",
      "CSS",
    ],
  };

  return (
    <html lang="en" className={`dark ${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-dark-950 text-zinc-100 selection:bg-sky-500/20 selection:text-sky-300 antialiased">
        {children}
      </body>
    </html>
  );
}
