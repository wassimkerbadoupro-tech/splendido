import { CTASection } from "@/components/CTASection";
import { EditorialSection } from "@/components/EditorialSection";
import { GalleryGrid } from "@/components/GalleryGrid";
import { Hero } from "@/components/Hero";
import { Reveal } from "@/components/Reveal";
import { SectionLabel } from "@/components/SectionLabel";
import { images } from "@/data/images";
import { restaurant } from "@/data/restaurant";

export default function Home() {
  return (
    <main>
      <Hero />
      <section className="section-pad">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-end">
          <Reveal>
            <SectionLabel>Splendido Marseille</SectionLabel>
            <h2 className="font-serif text-5xl leading-[0.94] md:text-8xl">
              {restaurant.claim}
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="max-w-2xl text-base leading-8 text-ink/68 md:text-xl">
              {restaurant.description}
            </p>
          </Reveal>
        </div>
      </section>
      <EditorialSection
        label="La salle"
        title="Baroque, solaire, faite pour les grandes arrivees."
        text="Une adresse Big Mamma pensee comme une scene : rouge profond, reflets dores, banquettes genereuses et une energie de trattoria du Sud."
        image={images.interior}
      />
      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto max-w-7xl">
          <GalleryGrid />
        </div>
      </section>
      <CTASection
        label="Reservation"
        title="Une table a Marseille, l'Italie en grand format."
        text="La maquette redirige vers le systeme officiel de reservation Big Mamma / SevenRooms."
      />
    </main>
  );
}
