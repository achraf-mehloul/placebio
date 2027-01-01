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
      <section id="showcase" className="overflow-hidden pt-10 pb-16 lg:pt-14 lg:pb-20">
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
      <div className="mx-auto flex max-w-6xl items-end justify-between gap-6 px-5">
        <h2 className="text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-[1.3]">
          شاهده من كل زاوية.
        </h2>
        <div className="hidden gap-2 sm:flex">
          <GalleryArrows active={active} show={show} />
        </div>
      </div>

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

      <div className="mx-auto mt-4 flex max-w-6xl items-center justify-center gap-4 px-5">
        <div className="flex gap-1" role="group" aria-label="اختر صورة">
          {GALLERY.map((photo, index) => (
            <button
              key={photo.src}
              type="button"
              onClick={() => show(index)}
              aria-label={`الصورة ${index + 1} من ${GALLERY.length}`}
              aria-current={index === active}
              className="group grid h-8 place-items-center px-1"
            >
              <span
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  index === active
                    ? "bg-foil w-9"
                    : "w-3 bg-foreground/35 group-hover:bg-foreground/60",
                )}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function GalleryArrows({ active, show }: { active: number; show: (index: number) => void }) {
  return (
    <>
      <Button
        variant="outline"
        size="icon"
        className="size-12 rounded-full"
        disabled={active === 0}
        onClick={() => show(active - 1)}
        aria-label="الصورة السابقة"
      >
        <ChevronRight className="size-5" />
      </Button>
      <Button
        variant="outline"
        size="icon"
        className="size-12 rounded-full"
        disabled={active === GALLERY.length - 1}
        onClick={() => show(active + 1)}
        aria-label="الصورة التالية"
      >
        <ChevronLeft className="size-5" />
      </Button>
    </>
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
              className="group absolute inset-0 grid place-items-end justify-center bg-linear-to-t from-background/80 via-transparent to-transparent pb-8"
            >
              <span className="flex items-center gap-3 rounded-full bg-pearl py-2 ps-2 pe-6 font-display font-bold text-plum transition-transform duration-300 group-hover:scale-105">
                <span className="grid size-12 place-items-center rounded-full bg-violet text-pearl">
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
