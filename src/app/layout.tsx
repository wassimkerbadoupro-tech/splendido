import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://wassimkerbadoupro-tech.github.io/splendido"),
  title: {
    default: "Splendido Marseille - Maquette premium non officielle",
    template: "%s | Splendido Marseille",
  },
  description:
    "Maquette premium non officielle pour Splendido, trattoria italienne Big Mamma a Marseille, proche du Vieux-Port.",
  keywords: [
    "restaurant italien Marseille",
    "Splendido Marseille",
    "Big Mamma Marseille",
    "trattoria Marseille Vieux-Port",
    "brunch italien Marseille",
    "privatisation restaurant Marseille",
  ],
  openGraph: {
    title: "Splendido Marseille - Une trattoria comme un spectacle",
    description:
      "Pasta fresca, decor baroque et grandes tablees au coeur de Marseille.",
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="h-full antialiased">
      <body className="min-h-full bg-ivory text-ink">
        <SmoothScrollProvider>
          <Header />
          {children}
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
