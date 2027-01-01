import { useEffect, useState } from "react";

import { WhatsAppIcon } from "@/components/landing/brand";
import { ORDER_URL, PRICE } from "@/lib/order";
import { cn } from "@/lib/utils";

/** A round button over the hero that opens into a labelled pill once the hero's own button is gone. */
export function FloatingWhatsApp() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("top");
    if (!hero) return;
    const observer = new IntersectionObserver(
      (entries) => setOpen(!(entries.at(-1)?.isIntersecting ?? true)),
      { rootMargin: "-25% 0px 0px 0px" },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <a
      href={ORDER_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="اطلب عبر واتساب، يفتح في نافذة جديدة"
      className="fixed end-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-50 flex h-15 items-center rounded-full bg-whatsapp text-whatsapp-foreground shadow-lift transition-transform duration-300 hover:scale-105 active:scale-95 lg:end-6 lg:bottom-6"
    >
      <span className="grid size-15 shrink-0 place-items-center">
        <WhatsAppIcon className="size-8" />
      </span>
      <span
        className={cn(
          "grid transition-[grid-template-columns,opacity] duration-500 ease-out",
          open ? "grid-cols-[1fr] opacity-100" : "grid-cols-[0fr] opacity-0",
        )}
      >
        <span className="overflow-hidden font-display font-bold whitespace-nowrap">
          <span className="pe-6">اطلب بـ {PRICE} دج</span>
        </span>
      </span>
    </a>
  );
}
