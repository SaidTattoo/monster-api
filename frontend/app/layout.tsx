import "../styles/globals.css";
import type { ReactNode } from "react";
import { Fira_Code } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-fira-code",
  display: "swap",
});

export const metadata = {
  title: "Multiverse Creatures API",
  description:
    "API pública de criaturas y hábitats de un multiverso, ideal para pruebas y demos."
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className={`${firaCode.variable} min-h-screen relative`}>
        <LanguageProvider>
          <div className="max-w-6xl mx-auto px-4 py-8 relative z-10">
            <Header />
            {children}
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  );
}