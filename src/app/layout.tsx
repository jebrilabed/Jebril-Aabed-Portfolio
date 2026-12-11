import type { Metadata } from "next";
import { Manrope, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ThemeProvider";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://jebril-aabed-portfolio.vercel.app"),
  title: {
    default: "Jebril Aabed | Web Developer (MERN Stack) & AI Engineer",
    template: "%s | Jebril Aabed",
  },
  description: "Jebril Aabed - Web Developer (MERN Stack) & AI Engineer specializing in MongoDB, Express.js, React.js, Node.js, Next.js, TypeScript, and AI integration (Gemini, LangChain, RAG).",
  keywords: [
    "Software Developer",
    "Frontend Developer",
    "Next.js",
    "React",
    "TypeScript",
    "AI Integration",
    "FastAPI",
    "Google Gemini",
    "LangChain",
    "RAG",
    "Tailwind CSS",
    "Web Developer",
    "Portfolio",
    "Jebril Aabed"
  ],
  authors: [{ name: "Jebril Aabed", url: "https://jebril-aabed-portfolio.vercel.app" }],
  creator: "Jebril Aabed",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://jebril-aabed-portfolio.vercel.app",
    title: "Jebril Aabed | Web Developer (MERN Stack) & AI Engineer",
    description: "Web Developer (MERN Stack) & AI Engineer specializing in MongoDB, Express.js, React.js, Node.js, Next.js, TypeScript, and AI integration (Gemini, LangChain, RAG).",
    siteName: "Jebril Aabed Portfolio",
    images: [
      {
        url: "/projects/protofolio.png",
        width: 1200,
        height: 630,
        alt: "Jebril Aabed - Software Developer Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Jebril Aabed | Web Developer (MERN Stack) & AI Engineer",
    description: "Web Developer (MERN Stack) & AI Engineer specializing in MongoDB, Express.js, React.js, Node.js, Next.js, TypeScript, and AI integration (Gemini, LangChain, RAG).",
    images: ["/projects/protofolio.png"],
  },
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
    canonical: "https://jebril-aabed-portfolio.vercel.app",
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", sizes: "64x64", type: "image/png" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  verification: {
    google: "google-site-verification-code", // Placeholder for GSC
  },
};

// import DevelopmentNotice from "@/components/DevelopmentNotice";
import AIChatWidget from "@/components/ai-assistant";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased scroll-smooth overflow-x-hidden" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(() => {
              const root = document.documentElement;
              let theme;
              try {
                const savedTheme = localStorage.getItem("portfolio-theme");
                if (savedTheme === "light" || savedTheme === "dark") {
                  theme = savedTheme;
                }
              } catch {}
              if (!theme) {
                theme = window.matchMedia("(prefers-color-scheme: light)").matches
                  ? "light"
                  : "dark";
              }
              root.dataset.theme = theme;
            })();`,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" />
      </head>
      <body suppressHydrationWarning className={`${manrope.variable} ${ibmPlexSans.variable} ${jetbrainsMono.variable} min-h-full flex flex-col bg-background text-foreground overflow-x-hidden`}>
        {/* <DevelopmentNotice /> */}
        <ThemeProvider>
          {children}
          <AIChatWidget />
        </ThemeProvider>
      </body>
    </html>
  );
}
