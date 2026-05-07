import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { EditorialSection } from "@/components/EditorialSection";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { images } from "@/data/images";

export const metadata: Metadata = {
  title: "Brunch",
  description: "Page brunch de la maquette Splendido Marseille.",
};

export default function BrunchPage() {
  return (
    <main className="pt-28">
      <section className="section-pad pt-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel>Brunch</SectionLabel>
            <h1 className="max-w-5xl font-serif text-6xl leading-[0.86] md:text-9xl">
              Le dimanche, l&apos;Italie s&apos;etire a table.
            </h1>
          </Reveal>
        </div>
      </section>
      <EditorialSection
        label="Dimanche"
        title="Grandes assiettes, cafe, dolci et tablees lentes."
        text="Une page de presentation pour mettre en avant l'offre brunch sans inventer de disponibilites ni de prix."
        image={images.brunch}
      />
      <CTASection
        label="Disponibilites"
        title="Verifier les horaires brunch sur le site officiel."
        text="Les horaires et services peuvent changer selon la saison et les disponibilites."
      />
    </main>
  );
}
