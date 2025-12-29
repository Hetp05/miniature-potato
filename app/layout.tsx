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
// const zodiak = localFont({
//   src: "../public/fonts/Zodiak-Variable.woff2",
// });

// const plusJakartaSans = localFont({
//   src: "../public/fonts/PlusJakartaSans-Variable.woff2",
// });

export const metadata: Metadata = {
  // Harp emoji : (🪉)
  title: "Lyra Inspire - Écrivez de la Poésie Parfaite en Français",
  description:
    "Compteur de syllabes intelligent suivant les règles classiques de versification française. Parfait pour poètes, étudiants et professeurs.",
  keywords: [
    "compteur de syllabes gratuit",
    "compteur de syllabes pour poésie",
    "compteur de syllabes français",
    "compteur de syllabes avec découpe",
    "meilleur compteur de syllabes",
    "compter les syllabes pour haïku",
    "compter les syllabes pour poème",
    "compter les syllabes pour chansons",
    "compter les syllabes pour l'apprentissage des langues",
    "compter les syllabes pour améliorer la prononciation",
    "application compteur de syllabes",
    "logiciel de découpe syllabique",
    "compteur de syllabes pour écrivains",
    "compteur de syllabes pour étudiants",
    "outil d'analyse de texte syllabique",
  ],
  metadataBase: new URL("https://lyrainspire.vercel.app"),
  openGraph: {
    title: "Lyra Inspire - Écrivez de la Poésie Parfaite en Français",
    description:
      "Compteur de syllabes intelligent suivant les règles classiques de versification française. Parfait pour poètes, étudiants et professeurs.",
    url: "https://lyrainspire.vercel.app",
    siteName: "Lyra Inspire",
    locale: "fr_FR",
    images: [
      {
        url: "https://lyrainspire.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Lyra Inspire - Écrivez de la Poésie Parfaite en Français",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lyra Inspire - Écrivez de la Poésie Parfaite en Français",
    description:
      "Compteur de syllabes intelligent suivant les règles classiques de versification française. Parfait pour poètes, étudiants et professeurs.",
    images: [
      {
        url: "https://lyrainspire.vercel.app/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Lyra Inspire - Écrivez de la Poésie Parfaite en Français",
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
