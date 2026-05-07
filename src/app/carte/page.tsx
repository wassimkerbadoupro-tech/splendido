import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { MenuCard } from "@/components/MenuCard";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { menuItems } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "La Carte",
  description: "Selection visuelle de plats italiens pour Splendido Marseille.",
};

export default function CartePage() {
  return (
    <main className="pt-28">
      <section className="section-pad pt-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel>La carte</SectionLabel>
            <h1 className="max-w-5xl font-serif text-6xl leading-[0.86] md:text-9xl">
              Pasta fresca, antipasti et dolci a partager.
            </h1>
          </Reveal>
        </div>
      </section>
      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2">
          {menuItems.map((item) => (
            <MenuCard key={item.title} item={item} />
          ))}
        </div>
      </section>
      <CTASection
        label="Carte officielle"
        title="Verifier la carte du jour avant de venir."
        text="Les plats, prix et disponibilites peuvent evoluer. Le site officiel reste la reference."
        cta="Voir le site officiel"
      />
    </main>
  );
}
