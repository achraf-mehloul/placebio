import { LogoDisc } from "@/components/landing/brand";
import { OrderButton } from "@/components/landing/order-button";
import { ThemeToggle } from "@/components/landing/theme-toggle";

const LINKS = [
  { href: "#features", label: "المكوّنات" },
  { href: "#showcase", label: "الصور والفيديو" },
  { href: "#why", label: "لماذا Placebio" },
  { href: "#order", label: "طريقة الطلب" },
  { href: "#faq", label: "أسئلة شائعة" },
];

export function SiteHeader() {
  return (
    <header className="absolute inset-x-0 top-0 z-40 px-4 pt-4 lg:fixed lg:pt-5">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full glass-bar dark ps-1 pe-1.5">
        <a href="#top" className="-my-3 rounded-full" aria-label="Placebio، أعلى الصفحة">
          <LogoDisc className="size-20 shadow-lift" />
        </a>
        <nav aria-label="أقسام الصفحة" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="block rounded-full px-4 py-1.5 text-[0.95rem] font-medium text-foreground transition-colors hover:bg-foreground/12"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <OrderButton variant="pearl" size="sm" />
        </div>
      </div>
    </header>
  );
}
