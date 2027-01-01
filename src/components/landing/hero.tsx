import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { FoilArcs, FoilCurve } from "@/components/landing/brand";
import { OrderButton } from "@/components/landing/order-button";
import { Price } from "@/components/landing/price";
import { MINERALS, VITAMINS } from "@/lib/product";

export function Hero() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const element = video.current;
    if (!element) return;
    // React does not render the muted attribute on the server, and phones only autoplay muted video.
    element.muted = true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    element.play().catch(() => setPlaying(false));
  }, []);

  function toggle() {
    const element = video.current;
    if (!element) return;
    if (element.paused) element.play().catch(() => setPlaying(false));
    else element.pause();
  }

  return (
    <section
      id="top"
      className="dark glow-dark relative isolate overflow-hidden bg-background text-foreground"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[clamp(31rem,82svh,44rem)] sm:h-[46rem] lg:inset-x-auto lg:end-0 lg:h-full lg:w-[64%]">
        <video
          ref={video}
          src="/video/placebio-hero.mp4"
          poster="/images/hero-poster.webp"
          width={576}
          height={1024}
          muted
          loop
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          aria-label="عبوة Placebio على حجر داكن والحبّات تتساقط حولها"
          className="hero-fade mx-auto size-full object-cover object-[50%_70%] sm:max-lg:w-[36rem] sm:max-lg:object-[50%_38%] lg:object-[50%_45%]"
        />
        <FoilArcs className="animate-arc pointer-events-none absolute top-[38%] left-1/2 h-[54%] max-w-none -translate-x-1/2 -translate-y-1/2 lg:top-[48%] lg:h-[min(50rem,90%)]" />
        <GlassFact
          number={VITAMINS.length}
          label="فيتامينًا"
          className="top-[19%] right-3 sm:right-[14%] lg:top-[24%] lg:right-[24%]"
        />
        <GlassFact
          number={MINERALS.length}
          label="معادن"
          className="top-[31%] left-3 [animation-delay:-2.2s] sm:left-[14%] lg:top-[58%] lg:left-[9%]"
        />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col px-3 pt-[clamp(15.5rem,42svh,23rem)] pb-5 sm:px-5 sm:pt-[25rem] lg:min-h-[min(54rem,100svh)] lg:justify-center lg:pt-28 lg:pb-6">
        <div className="glass w-full max-w-xl rounded-4xl px-5 pt-4 pb-5 sm:max-lg:mx-auto sm:p-9 lg:max-w-[30rem] lg:p-10 xl:max-w-[35rem] xl:p-11">
          <h1 className="text-[clamp(1.8rem,8.8vw,2.3rem)] leading-[1.3] font-extrabold sm:text-5xl sm:leading-[1.3] lg:text-[2.5rem] xl:text-[3rem]">
            بداية جديدة،
            <span className="text-foil block pb-2">وما تبقاش وحدك.</span>
          </h1>
          <p className="mt-1 text-[1.05rem] leading-[1.7] text-foreground/88 sm:mt-4 sm:text-xl sm:leading-[1.8]">
            Placebio مكمّل غذائي بـ12 فيتامينًا و8 معادن، يدعم جسمك ويرافقك في رحلة التعافي إلى جانب
            المتابعة الطبية.
          </p>
          <div className="mt-4 flex items-center justify-between gap-3 sm:mt-8 sm:justify-start sm:gap-8 lg:gap-5 xl:gap-8">
            <Price className="text-[clamp(2.2rem,10.2vw,2.6rem)] sm:text-6xl lg:text-5xl xl:text-6xl" />
            <OrderButton className="max-sm:flex-1 max-sm:gap-2 max-sm:px-3 lg:max-xl:px-6" />
          </div>
          <p className="mt-4 text-sm text-foreground/80 max-sm:pe-16">
            التوصيل والدفع نتفق عليهما معك مباشرة في محادثة واتساب.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}
        className="glass absolute top-28 left-4 grid size-11 place-items-center rounded-full text-foreground transition-transform hover:scale-105 lg:left-8"
      >
        {playing ? <Pause className="size-4.5" /> : <Play className="size-4.5" />}
      </button>

      <FoilCurve to="pearl" />
    </section>
  );
}

type GlassFactProps = { number: number; label: string; className: string };

/** A small glass tag floating beside the bottle. */
function GlassFact({ number, label, className }: GlassFactProps) {
  return (
    <p
      className={`glass animate-bottle absolute grid min-w-20 justify-items-center rounded-3xl px-3.5 py-2.5 font-display lg:min-w-28 lg:px-6 lg:py-4 ${className}`}
    >
      <span className="text-foil text-3xl leading-tight font-extrabold lg:text-5xl">{number}</span>
      <span className="text-sm font-semibold lg:text-lg">{label}</span>
    </p>
  );
}
