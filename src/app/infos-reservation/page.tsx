import type { Metadata } from "next";
import {
  Clock,
  ExternalLink,
  MapPin,
  TramFront,
  type LucideIcon,
} from "lucide-react";
import { CTASection } from "@/components/CTASection";
import { Reveal } from "@/components/Reveal";
import { ReservationButton } from "@/components/ReservationButton";
import { SectionLabel } from "@/components/SectionLabel";
import { faqs, restaurant } from "@/data/restaurant";
import { officialSiteUrl } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Infos & Reservation",
  description:
    "Adresse, acces, reservation officielle et FAQ pour Splendido Marseille.",
};

const infoCards: {
  Icon: LucideIcon;
  title: string;
  text: string;
}[] = [
  { Icon: MapPin, title: "Adresse", text: restaurant.address },
  {
    Icon: TramFront,
    title: "Acces",
    text: "Rue de la Republique, proche Vieux-Port et centre-ville.",
  },
  {
    Icon: Clock,
    title: "Horaires",
    text: "A verifier sur le site officiel avant de se deplacer.",
  },
];

export default function InfosPage() {
  return (
    <main className="pt-28">
      <section className="section-pad pt-16">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionLabel>Infos & reservation</SectionLabel>
            <h1 className="max-w-5xl font-serif text-6xl leading-[0.86] md:text-9xl">
              Toutes les infos utiles, sans faux systeme de reservation.
            </h1>
          </Reveal>
        </div>
      </section>
      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-3">
          {infoCards.map(({ Icon, title, text }) => (
            <article
              key={title}
              className="rounded-[1.5rem] border border-ink/10 bg-cream p-7"
            >
              <Icon className="mb-10 size-5 text-burgundy" />
              <h2 className="font-serif text-4xl leading-none">{title}</h2>
              <p className="mt-5 text-sm leading-7 text-ink/64">{text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="px-4 pb-20 md:px-8 md:pb-28">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="min-h-[24rem] rounded-[1.8rem] border border-ink/10 bg-[linear-gradient(135deg,#efe3d2,#f7f1e8_45%,#d8c7a8)] p-6 shadow-[0_30px_80px_rgba(23,20,18,0.10)]">
            <div className="flex h-full flex-col justify-between rounded-[1.3rem] border border-gold/45 p-6">
              <p className="text-[0.68rem] font-bold uppercase tracking-[0.24em] text-burgundy">
                Carte visuelle
              </p>
              <div>
                <p className="font-serif text-5xl leading-none">Vieux-Port</p>
                <p className="mt-4 max-w-sm text-sm leading-7 text-ink/64">
                  Placeholder premium pour une carte integree ou un embed
                  approuve par le client.
                </p>
              </div>
            </div>
          </div>
          <div className="rounded-[1.8rem] bg-burgundy p-7 text-ivory md:p-10">
            <SectionLabel>Reservation officielle</SectionLabel>
            <h2 className="font-serif text-5xl leading-[0.94]">Reserver via Big Mamma.</h2>
            <p className="mt-6 text-sm leading-7 text-ivory/70">
              La maquette ne collecte aucune reservation. Tous les CTA sortants
              doivent pointer vers le systeme officiel.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ReservationButton variant="light" />
              <ReservationButton
                label="Site officiel"
                href={officialSiteUrl}
                variant="outline"
              />
            </div>
          </div>
        </div>
      </section>
      <section className="section-pad bg-cream/70">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mb-10 font-serif text-5xl leading-[0.94] md:text-7xl">
              Questions rapides.
            </h2>
          </Reveal>
          <div className="grid gap-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-[1.2rem] border border-ink/10 bg-ivory p-6"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-3xl leading-none">
                  {faq.q}
                  <ExternalLink className="size-4 shrink-0 text-gold transition group-open:rotate-45" />
                </summary>
                <p className="mt-5 text-sm leading-7 text-ink/64">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <CTASection
        label="Final"
        title="Verifier, puis reserver."
        text="Adresse, horaires, menu et disponibilites peuvent evoluer. Le site officiel est la source de verite."
      />
    </main>
  );
}
