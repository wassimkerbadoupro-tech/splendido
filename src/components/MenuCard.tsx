import { ImageReveal } from "./ImageReveal";

type MenuCardProps = {
  item: {
    title: string;
    category: string;
    description: string;
    image: { src: string; alt: string };
  };
};

export function MenuCard({ item }: MenuCardProps) {
  return (
    <article className="group grid gap-5 border-t border-ink/15 pt-5 md:grid-cols-[0.72fr_1fr]">
      <ImageReveal image={item.image} className="aspect-[4/5] min-h-60" />
      <div className="flex flex-col justify-between gap-10 py-1">
        <div>
          <p className="mb-3 text-[0.66rem] font-bold uppercase tracking-[0.24em] text-burgundy">
            {item.category}
          </p>
          <h3 className="font-serif text-3xl leading-none text-ink md:text-4xl">
            {item.title}
          </h3>
        </div>
        <p className="max-w-sm text-sm leading-7 text-ink/68">
          {item.description}
        </p>
      </div>
    </article>
  );
}
