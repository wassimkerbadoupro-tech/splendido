import { ReservationButton } from "./ReservationButton";
import { SectionLabel } from "./SectionLabel";

export function CTASection({
  label,
  title,
  text,
  cta = "Reserver chez Splendido",
  href,
}: {
  label: string;
  title: string;
  text: string;
  cta?: string;
  href?: string;
}) {
  return (
    <section className="px-4 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-6xl rounded-[2rem] bg-burgundy px-6 py-14 text-ivory shadow-[0_35px_90px_rgba(74,17,20,0.28)] md:px-14 md:py-20">
        <SectionLabel>{label}</SectionLabel>
        <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <h2 className="max-w-3xl font-serif text-5xl leading-[0.92] md:text-7xl">
            {title}
          </h2>
          <div className="space-y-7">
            <p className="text-base leading-8 text-ivory/74">{text}</p>
            <ReservationButton label={cta} href={href} variant="light" />
          </div>
        </div>
      </div>
    </section>
  );
}
