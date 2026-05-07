"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { images } from "@/data/images";
import { reservationUrl } from "@/data/navigation";
import { ReservationButton } from "./ReservationButton";

export function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-ink text-ivory">
      <div className="circus-stripes absolute left-0 top-0 z-10 h-full w-3 opacity-85 md:w-5" />
      <div className="absolute right-4 top-28 z-10 hidden border border-gold/45 bg-ink/35 px-3 py-5 text-[0.58rem] font-bold uppercase text-gold backdrop-blur-md md:block">
        <span className="vertical-signature">Marseille / Republique</span>
      </div>
      <motion.div
        initial={reduceMotion ? false : { scale: 1.08, opacity: 0.72 }}
        animate={reduceMotion ? undefined : { scale: 1, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <Image
          src={images.hero.src}
          alt={images.hero.alt}
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,20,18,0.42),rgba(23,20,18,0.16)_42%,rgba(23,20,18,0.78))]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,20,18,0.42),transparent_32%,rgba(23,20,18,0.2))]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-4 pb-12 pt-28 md:px-8 md:pb-16">
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 34 }}
          animate={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="editorial-rule max-w-5xl pl-5 md:pl-8"
        >
          <div className="mb-5 flex flex-wrap items-center gap-3">
            <p className="border border-gold/55 bg-ink/25 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.32em] text-gold backdrop-blur">
              Big Mamma Marseille
            </p>
            <p className="hidden border border-ivory/25 bg-ivory/10 px-3 py-2 text-[0.62rem] font-bold uppercase tracking-[0.24em] text-ivory/78 backdrop-blur sm:block">
              Trattoria baroque
            </p>
          </div>
          <h1 className="max-w-full text-wrap font-serif text-[clamp(3.25rem,14vw,12rem)] leading-[0.82] tracking-normal text-ivory md:text-[clamp(4.4rem,17vw,12rem)] md:leading-[0.78]">
            <span className="block md:inline">Une</span>
            <span className="block md:inline"> trattoria</span>
            <span className="block italic text-gold">comme un spectacle.</span>
          </h1>
          <div className="mt-8 grid gap-7 md:grid-cols-[0.8fr_1fr] md:items-end">
            <p className="max-w-[21rem] text-base leading-8 text-ivory/82 md:max-w-xl md:text-xl">
              Pasta fresca, lumieres dorees et grandes tablees italiennes au
              coeur de Marseille.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row md:justify-end">
              <Link
                href="/experience"
                className="inline-flex min-h-12 items-center justify-center border border-ivory/32 bg-ink/20 px-6 text-[0.72rem] font-bold uppercase tracking-[0.2em] backdrop-blur transition hover:border-gold hover:text-gold"
              >
                Decouvrir l&apos;experience
              </Link>
              <ReservationButton href={reservationUrl} variant="light" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
