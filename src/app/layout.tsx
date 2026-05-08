import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import AmbientLayer from "@/components/AmbientLayer";
import Navigation from "@/components/Navigation";
import { UserProvider } from "@/components/auth/UserProvider";
import { PortfolioProvider } from "@/components/providers/PortfolioProvider";
import { IntelligenceProvider } from "@/components/providers/IntelligenceProvider";
import { EcosystemSyncProvider } from "@/components/providers/EcosystemSyncProvider";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PipXecutioner | AI-Powered Financial Operating System",
  description: "An elite institutional AI market intelligence ecosystem powered by living AI intelligence and real-time financial data systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`dark ${outfit.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-obsidian text-gray-100 overflow-x-hidden selection:bg-gold/30">
        <UserProvider>
          <PortfolioProvider>
            <EcosystemSyncProvider>
              <IntelligenceProvider>
                {/* Persistent Ambient Intelligence Layer */}
                <AmbientLayer />
                
                {/* Global Navigation */}
                <Navigation />

                {/* Main Content Area */}
                <main className="flex-grow flex flex-col relative z-10">
                  {children}
                </main>
              </IntelligenceProvider>
            </EcosystemSyncProvider>
          </PortfolioProvider>
        </UserProvider>
      </body>
    </html>
  );
}
