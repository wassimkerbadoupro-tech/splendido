import type { Metadata } from "next";
import { CTASection } from "@/components/CTASection";
import { EditorialSection } from "@/components/EditorialSection";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { images } from "@/data/images";
import { groupReservationUrl } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Groupes & Privatisation",
  description: "Groupes, grandes tables et privatisation chez Splendido Marseille.",
};

export default function GroupesPage() {
  return (
    <main className="pt-28">
      <section className="section-pad pt-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel>Groupes</SectionLabel>
            <h1 className="max-w-5xl font-serif text-6xl leading-[0.86] md:text-9xl">
              Grandes tablees, diners prives, esprit famiglia.
            </h1>
          </Reveal>
        </div>
      </section>
      <EditorialSection
        label="Privatisation"
        title="Une salle faite pour les reunions qui ont du volume."
        text="Cette maquette oriente les demandes de groupe vers le canal officiel, sans collecter de donnees de reservation."
        image={images.table}
      />
      <CTASection
        label="Contact officiel"
        title="Organiser une grande table via Big Mamma."
        text="Pour les groupes et privatisations, utiliser le parcours officiel afin d'obtenir les informations a jour."
        cta="Demander une table"
        href={groupReservationUrl}
      />
    </main>
  );
}
