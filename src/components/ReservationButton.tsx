import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { clsx } from "clsx";
import { reservationUrl } from "@/data/navigation";

export function ReservationButton({
  label = "Reserver",
  href = reservationUrl,
  variant = "dark",
}: {
  label?: string;
  href?: string;
  variant?: "dark" | "light" | "outline";
}) {
  return (
    <Link
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      className={clsx(
        "group inline-flex min-h-12 items-center justify-center gap-3 border px-6 text-[0.72rem] font-bold uppercase tracking-[0.2em] transition duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold",
        variant === "dark" &&
          "border-ink bg-ink text-ivory shadow-[10px_10px_0_rgba(74,17,20,0.18)] hover:-translate-y-0.5 hover:bg-burgundy",
        variant === "light" &&
          "border-ivory bg-ivory text-ink shadow-[10px_10px_0_rgba(23,20,18,0.16)] hover:-translate-y-0.5 hover:bg-gold",
        variant === "outline" &&
          "border border-current/25 text-current hover:-translate-y-0.5 hover:border-gold hover:text-gold",
      )}
    >
      <span>{label}</span>
      <ArrowUpRight className="size-4 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </Link>
  );
}
