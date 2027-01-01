import { Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { FoilArcs, FoilCurve } from "@/components/landing/brand";
import { OrderButton } from "@/components/landing/order-button";
import { Price } from "@/components/landing/price";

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
      className="dark relative isolate overflow-hidden bg-background text-foreground"
    >
      <div className="relative -z-10 h-[clamp(17rem,46svh,30rem)] sm:h-[34rem] lg:absolute lg:inset-y-0 lg:end-0 lg:h-full lg:w-[56%]">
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
          className="hero-fade mx-auto size-full object-cover sm:max-lg:w-[34rem] object-[50%_18%] lg:object-[50%_45%]"
        />
        <FoilArcs className="animate-arc pointer-events-none absolute top-[55%] left-1/2 h-[92%] max-w-none -translate-x-1/2 -translate-y-1/2 lg:top-[47%] lg:h-[min(46rem,82%)]" />
      </div>

      <div className="relative mx-auto flex max-w-6xl flex-col px-5 pb-8 lg:min-h-[min(54rem,100svh)] lg:justify-center lg:pt-32 lg:pb-10">
        <div className="-mt-10 max-w-xl sm:-mt-16 lg:mt-0 lg:max-w-[31rem]">
          <h1 className="text-[clamp(1.85rem,9.2vw,2.35rem)] leading-[1.3] font-extrabold sm:text-6xl sm:leading-[1.25] lg:text-[3.3rem]">
            بداية جديدة،
            <span className="text-foil block pb-2">وما تبقاش وحدك.</span>
          </h1>
          <p className="mt-2 text-[1.05rem] text-muted-foreground sm:mt-4 sm:text-xl sm:leading-[1.8]">
            Placebio مكمّل غذائي بـ12 فيتامينًا و8 معادن، يدعم جسمك ويرافقك في رحلة التعافي إلى جانب
            المتابعة الطبية.
          </p>
          <div className="mt-5 flex items-center justify-between gap-3 sm:mt-9 sm:justify-start sm:gap-8">
            <Price className="text-[clamp(2.3rem,10.6vw,2.6rem)] sm:text-6xl" />
            <OrderButton className="max-sm:flex-1 max-sm:gap-2 max-sm:px-3" />
          </div>
          <p className="mt-4 text-sm text-muted-foreground max-sm:pe-20">
            التوصيل والدفع نتفق عليهما معك مباشرة في محادثة واتساب.
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "إيقاف الفيديو" : "تشغيل الفيديو"}
        className="absolute top-28 left-4 grid size-11 place-items-center rounded-full border bg-background/60 text-foreground transition-colors hover:bg-secondary lg:left-8"
      >
        {playing ? <Pause className="size-4.5" /> : <Play className="size-4.5" />}
      </button>

      <FoilCurve to="pearl" />
    </section>
  );
}
