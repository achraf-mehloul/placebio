import { useId } from "react";

import { cn } from "@/lib/utils";

/** The two foil crescents that sit inside the ring of the Placebio logo. */
export function FoilArcs({ className }: { className?: string }) {
  const id = useId();
  return (
    <svg viewBox="0 0 400 400" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="var(--mint-light)" stopOpacity="0.2" />
          <stop offset="0.25" stopColor="var(--mint)" />
          <stop offset="0.5" stopColor="var(--mint-light)" />
          <stop offset="0.75" stopColor="var(--mint-deep)" />
          <stop offset="1" stopColor="var(--mint)" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      <path d="M24 120A194 194 0 0 1 376 120A204 204 0 0 0 24 120Z" fill={`url(#${id})`} />
      <path d="M24 280A194 194 0 0 0 376 280A204 204 0 0 1 24 280Z" fill={`url(#${id})`} />
    </svg>
  );
}

/** The sweeping violet and foil bands from the sticker, used to hand one section over to the next. */
export function FoilCurve({ to, flip = false }: { to: "pearl" | "plum"; flip?: boolean }) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 1440 160"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={cn("relative -mb-px block h-16 w-full sm:h-24 lg:h-36", flip && "-scale-x-100")}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1">
          <stop offset="0" stopColor="var(--mint)" />
          <stop offset="0.3" stopColor="var(--mint-light)" />
          <stop offset="0.55" stopColor="var(--mint)" />
          <stop offset="0.8" stopColor="var(--mint-deep)" />
          <stop offset="1" stopColor="var(--mint-light)" />
        </linearGradient>
      </defs>
      <path d="M0 0C380 132 900 160 1440 52V64C900 166 380 152 0 24Z" fill="var(--violet)" />
      <path d="M0 22C380 150 900 165 1440 62V72C900 171 380 168 0 48Z" fill={`url(#${id})`} />
      <path
        d="M0 46C380 167 900 170 1440 70V160H0Z"
        fill={to === "pearl" ? "var(--pearl)" : "var(--plum)"}
      />
    </svg>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
    </svg>
  );
}

/** The logo is drawn for a light ground, so it always sits on a pearl disc. */
export function LogoDisc({ className }: { className?: string }) {
  return (
    <span className={cn("grid shrink-0 place-items-center rounded-full bg-pearl p-1.5", className)}>
      <img src="/logo.svg" alt="Placebio" width={84} height={89} className="size-full" />
    </span>
  );
}
