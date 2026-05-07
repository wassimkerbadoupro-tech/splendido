"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

type ImageData = {
  src: string;
  alt: string;
};

export function ImageReveal({
  image,
  className,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: {
  image: ImageData;
  className?: string;
  priority?: boolean;
  sizes?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 28, rotateX: 5 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "-12%" }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      className={clsx("image-frame group overflow-hidden", className)}
    >
      <Image
        src={image.src}
        alt={image.alt}
        fill
        unoptimized
        priority={priority}
        sizes={sizes}
        className="object-cover transition duration-[1200ms] ease-out group-hover:scale-[1.045]"
      />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(115deg,transparent_0%,rgba(255,255,255,0.18)_45%,transparent_62%)] opacity-0 transition duration-700 group-hover:opacity-100" />
    </motion.div>
  );
}
