import type { Metadata } from "next";
import { SITE } from "@/data/club";
import { ThemeProvider } from "@/components/prix/ThemeProvider";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingFab } from "@/components/PrixMarks";
import { PrixLoader } from "@/components/prix/PrixLoader";
import { ScrollProgressBar } from "@/components/prix/ScrollProgressBar";
// import { LinpackCursor } from "@/components/prix/LinpackCursor";
import "./globals.css";

export const metadata: Metadata = {
  title: `${SITE.fullName} — ${SITE.institution}`,
  description:
    "Official website of LINPACK Club at VIT Bhopal University — MATLAB, Overleaf, LaTeX workshops, hackathons, research circles, and student resources.",
  icons: {
    icon: SITE.logo,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,400..700&family=Geist:wght@300..700&family=IBM+Plex+Mono:wght@400;500&family=Newsreader:ital,opsz,wght@1,6..72,400..500&display=swap"
          rel="stylesheet"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('linpack-theme');document.documentElement.setAttribute('data-theme',t==='light'?'light':'dark');}catch(e){}`,
          }}
        />
      </head>
      <body className="film-grain bg-[var(--paper)] text-[var(--ink)] antialiased overflow-x-clip">
        <ThemeProvider>
          <SmoothScroll>
            <ScrollProgressBar />
            {/* <LinpackCursor /> */}
            <PrixLoader />
            <Navbar />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <FloatingFab />
          </SmoothScroll>
        </ThemeProvider>
      </body>
    </html>
  );
}
