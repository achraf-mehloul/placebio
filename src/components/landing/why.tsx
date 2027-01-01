import { Composition } from "@/components/landing/composition";

const REASONS = [
  {
    title: "تركيبة معلنة بالكامل",
    text: "كل فيتامين وكل معدن مكتوب على الملصق بكميته ونسبته. تعرف ما تتناوله قبل أن تطلب.",
  },
  {
    title: "فيتامينات ومعادن معًا",
    text: "12 فيتامينًا و8 معادن مجموعة في قرص واحد، بدل عدّة عبوات على الطاولة.",
  },
  {
    title: "صريح معك من البداية",
    text: "مكمّل غذائي وليس دواءً. يأتي إلى جانب طبيبك والمتابعة النفسية، ولا يأخذ مكانهما.",
  },
  {
    title: "تسأل قبل أن تقرّر",
    text: "لا استمارة طويلة ولا دفع على الصفحة. تسألنا على واتساب، ثم تقرّر وأنت مرتاح.",
  },
];

export function Why() {
  return (
    <section id="why" className="mx-auto max-w-6xl px-5 pt-14 pb-20 lg:pt-20 lg:pb-28">
      <h2
        data-reveal
        className="mx-auto max-w-3xl text-center text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-[1.3]"
      >
        لماذا Placebio بالذات؟
      </h2>

      <div className="mt-10 grid items-center gap-x-12 gap-y-10 lg:mt-14 lg:grid-cols-[1fr_22rem_1fr]">
        <div data-reveal className="relative mx-auto w-64 sm:w-72 lg:order-2 lg:w-full">
          {/* The double oval that frames the front of the label. */}
          <div className="rounded-[50%] border-2 border-primary/70 p-2">
            <div className="bg-foil rounded-[50%] p-1.5">
              <img
                src="/images/placebio-in-hand.webp"
                alt="عبوة Placebio محمولة باليد"
                width={464}
                height={696}
                loading="lazy"
                className="aspect-[3/4] w-full rounded-[50%] object-cover"
              />
            </div>
          </div>
        </div>
        <ReasonPair reasons={REASONS.slice(0, 2)} className="lg:order-1" />
        <ReasonPair reasons={REASONS.slice(2)} className="lg:order-3" />
      </div>

      <Composition />
    </section>
  );
}

function ReasonPair({ reasons, className }: { reasons: typeof REASONS; className: string }) {
  return (
    <ul className={`grid gap-8 lg:gap-20 ${className}`}>
      {reasons.map((reason) => (
        <li key={reason.title} data-reveal className="relative border-s-2 border-mint ps-5">
          <h3 className="text-xl font-bold sm:text-2xl">{reason.title}</h3>
          <p className="mt-2 text-muted-foreground sm:text-lg">{reason.text}</p>
        </li>
      ))}
    </ul>
  );
}
