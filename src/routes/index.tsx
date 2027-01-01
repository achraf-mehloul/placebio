import { createFileRoute } from "@tanstack/react-router";

import { Faq } from "@/components/landing/faq";
import { Features } from "@/components/landing/features";
import { FinalCta } from "@/components/landing/final-cta";
import { FloatingWhatsApp } from "@/components/landing/floating-whatsapp";
import { Hero } from "@/components/landing/hero";
import { Showcase } from "@/components/landing/showcase";
import { SiteHeader } from "@/components/landing/site-header";
import { Steps } from "@/components/landing/steps";
import { Why } from "@/components/landing/why";
import { useReveal } from "@/hooks/use-reveal";

const TITLE = "Placebio | مكمّل غذائي بـ12 فيتامينًا و8 معادن بسعر 3999 دج";
const DESCRIPTION =
  "Placebio مكمّل غذائي يدعم جسمك ويرافقك في رحلة التعافي إلى جانب المتابعة الطبية. السعر 3999 دج، واطلبه مباشرة عبر واتساب.";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "ar_DZ" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preload", as: "image", href: "/images/hero-poster.webp", fetchPriority: "high" },
      {
        rel: "preload",
        as: "font",
        type: "font/woff2",
        href: "/fonts/alexandria-arabic.woff2",
        crossOrigin: "anonymous",
      },
    ],
  }),
  component: Index,
});

function Index() {
  useReveal();

  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Showcase />
        <Why />
        <Steps />
        <Faq />
        <FinalCta />
      </main>
      <FloatingWhatsApp />
    </>
  );
}
