import { Plus_Jakarta_Sans, Outfit, Cormorant_Garamond, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Providers } from "@/components/providers";
import Navbar from "@/components/Navbar";
import { Toaster } from "@/components/ui/toaster";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata = {
  title: "Yassine Louati — AI & Data Science Engineer | Portfolio",
  description:
    "Explore the portfolio of Yassine Louati (Yassino) — Data Science & AI Engineer, Full-Stack Developer, and Problem Solver.",
  icons: { icon: "/ppp.png" },
  openGraph: {
    title: "Yassine Louati — AI & Data Science Engineer",
    images: ["/ppp.png"],
    description: "Explore my projects, skills, certifications, and experience.",
    keywords:
      "yassine,yassino,louati,yassine louati,yessine,loueti,Data,Science,Web,Dev,Portfolio,AI,UML,diagram,generator,class diagram,sequence diagram,use case diagram,software design,modeling",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${jakarta.variable} ${outfit.variable} ${cormorant.variable} ${jetbrains.variable} dark`}
    >
      <body className="font-sans bg-[#07070a] text-[#f3f1ed] min-h-screen flex flex-col relative selection:bg-[#e5c185]/30 selection:text-[#f5dfb8]">
        <Providers>
          <Navbar />
          <main className="flex-grow relative z-10">{children}</main>
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
