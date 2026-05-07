import Link from "next/link";
import { MapPin } from "lucide-react";
import { navigation, officialSiteUrl } from "@/data/navigation";
import { restaurant } from "@/data/restaurant";

export function Footer() {
  return (
    <footer className="bg-ink px-4 py-14 text-ivory md:px-8">
      <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-[1fr_0.8fr_0.8fr]">
        <div>
          <p className="font-serif text-5xl leading-none">Splendido</p>
          <p className="mt-5 max-w-sm text-sm leading-7 text-ivory/62">
            Maquette de presentation non officielle - images et marques
            appartenant a leurs proprietaires respectifs.
          </p>
        </div>
        <div>
          <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-gold">
            Navigation
          </p>
          <div className="grid gap-3">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-ivory/70 transition hover:text-gold"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <p className="mb-5 text-[0.68rem] font-bold uppercase tracking-[0.24em] text-gold">
            Infos
          </p>
          <p className="flex gap-3 text-sm leading-7 text-ivory/70">
            <MapPin className="mt-1 size-4 shrink-0 text-gold" />
            <span>
              {restaurant.address}
              <br />
              Horaires et carte a verifier sur le site officiel.
            </span>
          </p>
          <Link
            href={officialSiteUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-6 inline-block text-xs font-bold uppercase tracking-[0.22em] text-gold"
          >
            Site officiel Big Mamma
          </Link>
        </div>
      </div>
    </footer>
  );
}
