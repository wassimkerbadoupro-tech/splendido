"use client";

import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { navigation, reservationUrl } from "@/data/navigation";

export function MobileMenu({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-ivory text-ink md:hidden"
        >
          <div className="flex h-full flex-col px-5 py-5">
            <div className="flex items-center justify-between">
              <Link
                href="/"
                onClick={onClose}
                className="font-serif text-3xl leading-none"
              >
                Splendido
              </Link>
              <button
                type="button"
                onClick={onClose}
                className="grid size-11 place-items-center rounded-full border border-ink/15"
                aria-label="Fermer le menu"
              >
                <X className="size-5" />
              </button>
            </div>
            <nav className="my-auto grid gap-4">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link
                    href={item.href}
                    onClick={onClose}
                    className="block border-b border-ink/12 py-4 font-serif text-5xl leading-none"
                  >
                    {item.label}
                  </Link>
                </motion.div>
              ))}
            </nav>
            <Link
              href={reservationUrl}
              target="_blank"
              rel="noreferrer"
              className="mb-3 inline-flex min-h-14 items-center justify-center rounded-full bg-burgundy px-6 text-[0.72rem] font-bold uppercase tracking-[0.22em] text-ivory"
            >
              Reserver
            </Link>
            <p className="text-xs leading-6 text-ink/55">
              Maquette de presentation non officielle.
            </p>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
