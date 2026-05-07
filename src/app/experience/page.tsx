import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { EditorialSection } from "@/components/EditorialSection";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { images } from "@/data/images";
import { experiencePillars } from "@/data/restaurant";

export const metadata: Metadata = {
  title: "L'Experience",
  description: "Ambiance, decor et experience de table chez Splendido Marseille.",
};

export default function ExperiencePage() {
  return (
    <main className="pt-28">
      <section className="section-pad pt-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel>L&apos;experience</SectionLabel>
            <h1 className="max-w-5xl font-serif text-6xl leading-[0.86] md:text-9xl">
              Une trattoria qui joue la carte du spectacle.
            </h1>
          </Reveal>
        </div>
      </section>
      <EditorialSection
        label="Decor"
        title="Rouge profond, dorures et energie de salle."
        text="Le lieu installe une ambiance theatrale sans perdre l'esprit trattoria : convivial, chaud, vivant."
        image={images.bar}
      />
      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 md:grid-cols-3">
          {experiencePillars.map((pillar) => (
            <article
              key={pillar.title}
              className="border border-ink/10 bg-cream p-7"
            >
              <h2 className="font-serif text-4xl leading-none">{pillar.title}</h2>
              <p className="mt-5 text-sm leading-7 text-ink/64">
                {pillar.text}
              </p>
            </article>
          ))}
        </div>
      </section>
      <CTASection
        label="Venir"
        title="Choisir l'ambiance, puis reserver officiellement."
        text="Tous les liens de reservation sortent vers le service officiel."
      />
    </main>
  );
}
