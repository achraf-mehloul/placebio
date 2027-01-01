import { ChevronLeft, ChevronRight, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { FoilCurve } from "@/components/landing/brand";
import { Button } from "@/components/ui/button";
import { GALLERY } from "@/lib/product";
import { cn } from "@/lib/utils";

/** Start a few photos in, so there is something to see on both sides. */
const FIRST_PHOTO = 2;

export function Showcase() {
  return (
    <div className="dark bg-background text-foreground">
      <div className="bg-pearl">
        <FoilCurve to="plum" flip />
      </div>
      <section id="showcase" className="glow-dark overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20">
        <Gallery />
        <Film />
      </section>
      <FoilCurve to="pearl" />
    </div>
  );
}

function Gallery() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(FIRST_PHOTO);

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Array.from(element.children).indexOf(entry.target));
          }
        }
      },
      // A thin band in the middle of the track: whichever photo crosses it is the current one.
      { root: element, rootMargin: "0px -49% 0px -49%" },
    );
    const first = element.children[FIRST_PHOTO];
    if (first) {
      const box = element.getBoundingClientRect();
      const target = first.getBoundingClientRect();
      element.scrollLeft += target.left + target.width / 2 - (box.left + box.width / 2);
    }
    for (const child of element.children) observer.observe(child);
    return () => observer.disconnect();
  }, []);

  function show(index: number) {
    const element = track.current;
    const slide = element?.children[index];
    if (!element || !slide) return;
    const box = element.getBoundingClientRect();
    const target = slide.getBoundingClientRect();
    element.scrollBy({
      left: target.left + target.width / 2 - (box.left + box.width / 2),
      behavior: "smooth",
    });
  }

  return (
    <div data-reveal>
      <h2 className="mx-auto max-w-6xl px-5 text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-[1.3]">
        شاهده من كل زاوية.
      </h2>

      <ul
        ref={track}
        tabIndex={0}
        aria-label="معرض صور المنتج"
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[calc(50%-36vw)] py-4 sm:gap-6 sm:px-[calc(50%-10rem)] lg:mt-10"
      >
        {GALLERY.map((photo, index) => (
          <li
            key={photo.src}
            className={cn(
              "w-[72vw] shrink-0 snap-center transition duration-500 ease-out sm:w-80",
              index === active ? "scale-100" : "scale-[0.92] opacity-60",
            )}
          >
            <img
              src={photo.src}
              alt={photo.alt}
              width={464}
              height={696}
              loading="lazy"
              draggable={false}
              className="aspect-[2/3] w-full rounded-4xl object-cover"
            />
          </li>
        ))}
      </ul>

      {/* Rides over the lower edge of the current photo, which shows through the glass. */}
      <div className="relative z-10 mx-auto -mt-20 mb-4 flex w-fit items-center rounded-full glass p-1.5">
        <GalleryArrow direction="previous" active={active} show={show} />
        <div className="flex" role="group" aria-label="اختر صورة">
          {GALLERY.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => show(index)}
              aria-label={`الصورة ${index + 1} من ${GALLERY.length}`}
              aria-current={index === active}
              className="group grid h-11 place-items-center px-1"
            >
              <span
                className={cn(
                  "h-2 rounded-full transition-all duration-500",
                  index === active
                    ? "bg-foil w-7"
                    : "w-2 bg-foreground/50 group-hover:bg-foreground/80",
                )}
              />
            </button>
          ))}
        </div>
        <GalleryArrow direction="next" active={active} show={show} />
      </div>
    </div>
  );
}

type GalleryArrowProps = {
  direction: "previous" | "next";
  active: number;
  show: (index: number) => void;
};

function GalleryArrow({ direction, active, show }: GalleryArrowProps) {
  const next = direction === "next";
  const Icon = next ? ChevronLeft : ChevronRight;
  return (
    <Button
      variant="ghost"
      size="icon"
      className="size-11 rounded-full hover:bg-foreground/15 hover:text-foreground"
      disabled={active === (next ? GALLERY.length - 1 : 0)}
      onClick={() => show(active + (next ? 1 : -1))}
      aria-label={next ? "الصورة التالية" : "الصورة السابقة"}
    >
      <Icon className="size-5" />
    </Button>
  );
}

function Film() {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  function start() {
    setStarted(true);
    video.current?.play().catch(() => setStarted(false));
  }

  return (
    <div
      data-reveal
      className="mx-auto mt-16 grid max-w-6xl items-center gap-10 px-5 lg:mt-24 lg:grid-cols-2 lg:gap-20"
    >
      <div className="bg-foil mx-auto w-full max-w-xs rounded-[2.5rem] p-1.5 lg:order-2 lg:max-w-sm">
        <div className="relative overflow-hidden rounded-[2.2rem] bg-background">
          <video
            ref={video}
            src="/video/placebio-film.mp4"
            poster="/images/film-poster.webp"
            width={464}
            height={832}
            preload="none"
            playsInline
            controls={started}
            aria-label="فيديو تقديم Placebio"
            className="aspect-[464/832] w-full object-cover"
          />
          {!started && (
            <button
              type="button"
              onClick={start}
              aria-label="شغّل الفيديو بالصوت"
              className="group absolute inset-0 grid place-items-end justify-center bg-linear-to-t from-background/50 via-transparent to-transparent pb-8"
            >
              <span className="flex items-center gap-3 glass rounded-full py-2 ps-2 pe-6 font-display font-bold text-foreground transition-transform duration-300 group-hover:scale-105">
                <span className="grid size-12 place-items-center rounded-full bg-pearl text-plum">
                  <Play className="size-5 fill-current" />
                </span>
                شغّل الفيديو
              </span>
            </button>
          )}
        </div>
      </div>
      <div className="max-lg:text-center">
        <h3 className="text-2xl leading-snug font-extrabold sm:text-4xl sm:leading-[1.35]">
          ثماني عشرة ثانية تكفي لتتعرّف عليه.
        </h3>
        <p className="mt-4 text-lg text-muted-foreground">
          شاهد العبوة والحبّات كما هي في الواقع، واسمع بصوتنا لماذا يبدأ التعافي أيضًا من دعم صحتك
          الجسدية.
        </p>
      </div>
    </div>
  );
}
