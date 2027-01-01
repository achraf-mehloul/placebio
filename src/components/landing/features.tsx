import { MINERALS, VITAMINS } from "@/lib/product";

export function Features() {
  return (
    <section id="features" className="glow-light">
      <div className="mx-auto max-w-6xl px-5 pt-14 pb-20 lg:pt-20 lg:pb-28">
        <div data-reveal className="max-w-2xl">
          <h2 className="text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-[1.3]">
            عشرون عنصرًا غذائيًا في قرص واحد.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            جسمك يحتاج إلى سند وأنت تبدأ من جديد. هذا ما يحمله Placebio إليه، كما هو مكتوب على
            الملصق.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:mt-14 lg:grid-cols-12">
          <article
            data-reveal
            className="dark bg-sticker glass-rim relative col-span-2 overflow-hidden rounded-4xl p-6 text-foreground sm:p-10 lg:col-span-7"
          >
            <h3 className="flex items-baseline gap-3 font-extrabold">
              <span className="text-foil text-7xl leading-none sm:text-8xl">12</span>
              <span className="text-2xl sm:text-3xl">فيتامينًا</span>
            </h3>
            <ul className="mt-8 flex flex-wrap gap-2.5" aria-label="قائمة الفيتامينات">
              {VITAMINS.map((vitamin) => (
                <li
                  key={vitamin.name}
                  dir="ltr"
                  className="grid h-12 min-w-16 place-items-center rounded-[50%] glass-rim bg-foreground/10 px-4 font-display font-semibold"
                >
                  {vitamin.name.replace(" (PP)", "")}
                </li>
              ))}
            </ul>
          </article>

          <PhotoTile
            src="/images/placebio-tablets-glass.webp"
            title="30 حبّة"
            text="في كل عبوة"
            crop="object-[50%_60%]"
            className="lg:col-span-5"
          />
          <PhotoTile
            src="/images/placebio-closeup-dark.webp"
            title="زجاج داكن"
            text="بغطاء ذهبي"
            crop="object-top"
            className="lg:col-span-5"
          />

          <article
            data-reveal
            className="relative col-span-2 glass overflow-hidden rounded-4xl p-6 sm:p-10 lg:col-span-7"
          >
            <span aria-hidden="true" className="bg-foil absolute inset-x-0 top-0 h-1.5" />
            <h3 className="flex items-baseline gap-3 font-extrabold">
              <span className="text-7xl leading-none text-primary sm:text-8xl">8</span>
              <span className="text-2xl sm:text-3xl">معادن</span>
            </h3>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 sm:grid-cols-4" aria-label="قائمة المعادن">
              {MINERALS.map((mineral) => (
                <li
                  key={mineral.name}
                  className="border-t border-primary/15 py-3 font-display font-semibold"
                >
                  {mineral.name}
                </li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </section>
  );
}

type PhotoTileProps = { src: string; title: string; text: string; crop: string; className: string };

function PhotoTile({ src, title, text, crop, className }: PhotoTileProps) {
  return (
    <article
      data-reveal
      className={`dark group relative aspect-[3/4] overflow-hidden rounded-4xl bg-background text-foreground lg:aspect-auto lg:min-h-96 ${className}`}
    >
      <img
        src={src}
        alt=""
        width={464}
        height={696}
        loading="lazy"
        className={`absolute inset-0 size-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105 ${crop}`}
      />
      <div className="glass absolute inset-x-2.5 bottom-2.5 rounded-[1.6rem] px-4 py-3 sm:inset-x-4 sm:bottom-4 sm:px-7 sm:py-5">
        <h3 className="text-xl font-extrabold sm:text-3xl">{title}</h3>
        <p className="text-foreground/85 max-sm:text-sm sm:text-lg">{text}</p>
      </div>
    </article>
  );
}
