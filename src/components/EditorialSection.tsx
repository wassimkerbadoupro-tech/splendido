import { ImageReveal } from "./ImageReveal";
import { Reveal } from "./Reveal";
import { SectionLabel } from "./SectionLabel";

export function EditorialSection({
  label,
  title,
  text,
  image,
  reverse = false,
}: {
  label: string;
  title: string;
  text: string;
  image: { src: string; alt: string };
  reverse?: boolean;
}) {
  return (
    <section className="section-pad">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 md:items-center md:gap-16">
        <Reveal className={reverse ? "md:order-2" : undefined}>
          <SectionLabel>{label}</SectionLabel>
          <h2 className="max-w-xl font-serif text-5xl leading-[0.94] text-ink md:text-7xl">
            {title}
          </h2>
          <p className="mt-7 max-w-lg text-base leading-8 text-ink/68 md:text-lg">
            {text}
          </p>
        </Reveal>
        <ImageReveal
          image={image}
          className="aspect-[4/5] min-h-[28rem]"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
      </div>
    </section>
  );
}
