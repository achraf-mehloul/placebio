import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";

import { isNight, setNight } from "@/lib/theme";

export function ThemeToggle() {
  const [night, setNightState] = useState(false);

  useEffect(() => setNightState(isNight()), []);

  function toggle() {
    const next = !isNight();
    setNight(next);
    setNightState(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={night}
      aria-label="الوضع الليلي"
      title={night ? "الوضع النهاري" : "الوضع الليلي"}
      className="grid size-11 shrink-0 place-items-center rounded-full bg-foreground/10 text-foreground transition-colors hover:bg-foreground/20"
    >
      {/* The header is always dark, so the icons follow the page's own class, not the dark: variant. */}
      <Moon className="size-5 in-[html.dark]:hidden" />
      <Sun className="hidden size-5 in-[html.dark]:block" />
    </button>
  );
}
