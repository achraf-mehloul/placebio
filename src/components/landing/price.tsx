import { PRICE } from "@/lib/order";
import { cn } from "@/lib/utils";

export function Price({ className }: { className?: string }) {
  return (
    <p
      className={cn(
        "flex items-baseline gap-2 font-display leading-none font-extrabold whitespace-nowrap",
        className,
      )}
    >
      <span className="tabular-nums">{PRICE}</span>
      <span className="text-[0.5em] font-semibold text-primary">دج</span>
    </p>
  );
}
