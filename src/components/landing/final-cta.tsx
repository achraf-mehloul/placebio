import { FoilArcs, FoilCurve, LogoDisc } from "@/components/landing/brand";
import { OrderButton } from "@/components/landing/order-button";
import { Price } from "@/components/landing/price";
import { ORDER_URL, WHATSAPP_DISPLAY } from "@/lib/order";

export function FinalCta() {
  return (
    <div className="dark bg-background text-foreground">
      <div className="bg-pearl">
        <FoilCurve to="plum" />
      </div>
      <section className="glow-dark">
        <div className="mx-auto grid max-w-6xl items-center overflow-hidden px-5 pt-8 pb-16 lg:grid-cols-2 lg:gap-6 lg:pt-12 lg:pb-28">
          <div
            data-reveal
            className="relative isolate mx-auto grid size-80 place-items-center sm:size-[30rem] lg:order-2"
          >
            <div
              aria-hidden="true"
              className="absolute inset-[14%] -z-10 rounded-full bg-violet blur-3xl"
            />
            <FoilArcs className="animate-arc absolute inset-0 -z-10" />
            <img
              src="/images/placebio-bottle-front.webp"
              alt="عبوة Placebio، مكمّل غذائي، 30 حبّة"
              width={644}
              height={1217}
              loading="lazy"
              className="animate-bottle h-[17rem] w-auto sm:h-[25rem]"
            />
          </div>
          <div
            data-reveal
            className="glass relative z-10 rounded-4xl px-5 py-7 max-lg:-mt-8 max-lg:text-center sm:p-12"
          >
            <h2 className="text-5xl leading-[1.3] font-extrabold sm:text-7xl sm:leading-[1.25]">
              ابدأ <span className="text-foil pb-2">اليوم.</span>
            </h2>
            <p className="mt-3 text-lg text-foreground/85 sm:text-xl">
              خطوتك الأولى نحو بداية جديدة رسالة واحدة على واتساب.
            </p>
            <Price className="mt-8 text-6xl max-lg:justify-center sm:text-7xl" />
            <OrderButton className="mt-8 h-16 text-xl max-sm:w-full sm:px-12" />
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pt-10 pb-28 sm:flex-row sm:items-center sm:gap-8 lg:pb-12">
          <LogoDisc className="size-20" />
          <p className="max-w-2xl text-sm text-muted-foreground">
            Placebio مكمّل غذائي وليس دواءً، ولا يعوّض التشخيص أو العلاج الطبي أو المتابعة النفسية.
            استشر الطبيب أو الصيدلي قبل الاستعمال، ولا توقف علاجك دون استشارته.
          </p>
          <a
            href={ORDER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-display font-semibold whitespace-nowrap hover:text-primary sm:ms-auto lg:me-44"
          >
            <bdi dir="ltr">{WHATSAPP_DISPLAY}</bdi>
            <span className="sr-only">واتساب، يفتح في نافذة جديدة</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
