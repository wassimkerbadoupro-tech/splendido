import { images } from "@/data/images";
import { ImageReveal } from "./ImageReveal";

const gallery = [
  images.interior,
  images.bar,
  images.table,
  images.burrata,
  images.pasta,
  images.dessert,
];

export function GalleryGrid() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
      {gallery.map((image, index) => (
        <ImageReveal
          key={image.src}
          image={image}
          className={
            index === 0 || index === 5
              ? "aspect-[4/5] lg:col-span-2 lg:row-span-2"
              : "aspect-[4/5] lg:col-span-2"
          }
          sizes="(max-width: 768px) 100vw, 33vw"
        />
      ))}
    </div>
  );
}
