import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { Libre_Baskerville } from "next/font/google";
import { Lora } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";

// import { ClerkProvider } from "@clerk/nextjs";

const libreBaskerville = Libre_Baskerville({
  variable: "--font-libreBaskerville",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "Lyra Inspire - Compteur de Syllabes Intelligent pour la Poésie en Français",
  description:
    "Découvrez Lyra Inspire, l'outil parfait pour compter les syllabes en poésie française. Idéal pour poètes, étudiants, et enseignants, respectant les règles classiques de versification.",
  keywords: [
    "compteur de syllabes français",
    "compteur de syllabes pour poésie",
    "compteur de syllabes gratuit",
    "outil de découpe syllabique",
    "compteur de syllabes pour poème",
    "compter les syllabes haïku",
    "compter les syllabes chanson",
    "application compteur de syllabes",
    "compteur syllabique pour écrivains",
    "compteur de syllabes pour étudiants",
    "compteur syllabique pour professeurs",
    "compter les syllabes pour apprendre le français",
    "analyse syllabique pour la poésie",
    "compteur syllabique classique",
    "logiciel d'analyse syllabique",
  ],
  metadataBase: new URL("https://lyrainspire.vercel.app"),
  openGraph: {
    title:
      "Lyra Inspire - Compteur de Syllabes Intelligent pour la Poésie en Français",
    description:
      "Lyra Inspire est un compteur de syllabes intelligent qui respecte les règles classiques de la poésie française. Outil idéal pour poètes, étudiants et enseignants.",
    url: "https://lyrainspire.vercel.app",
    siteName: "Lyra Inspire",
    locale: "fr_FR",
    images: [
      {
        url: "https://lyrainspire.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Lyra Inspire - Outil de Compte de Syllabes pour Poésie",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Lyra Inspire - Compteur de Syllabes Intelligent pour la Poésie en Français",
    description:
      "Lyra Inspire est un outil essentiel pour les poètes et étudiants, permettant un comptage précis des syllabes en respectant la versification française.",
    images: [
      {
        url: "https://lyrainspire.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Lyra Inspire - Compteur de Syllabes pour Poésie",
      },
    ],
  },
  authors: [{ name: "Het" }],
  creator: "Het",
  publisher: "Het",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://lyrainspire.vercel.app",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // <ClerkProvider>
    <html lang="fr" suppressHydrationWarning={true}>
      <head>
        <meta
          name="google-site-verification"
          content="JkDAhnUkvhn5icB2FZIR8rtM76PaoYlk7oVaFB-dnmg"
        />
      </head>
      <body
        className={`${libreBaskerville.variable} ${lora.variable} antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Analytics />
        </ThemeProvider>
      </body>
    </html>
    // </ClerkProvider>
  );
}
