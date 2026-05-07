import { clsx } from "clsx";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={clsx(
        "mb-5 text-[0.68rem] font-semibold uppercase tracking-[0.28em] text-gold",
        className,
      )}
    >
      {children}
    </p>
  );
}
