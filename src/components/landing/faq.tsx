import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQ } from "@/lib/product";

export function Faq() {
  return (
    <section id="faq" className="glow-light">
      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-16 lg:grid-cols-[2fr_3fr] lg:gap-20 lg:py-28">
        <div data-reveal>
          <h2 className="text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-[1.3] lg:sticky lg:top-32">
            أسئلة شائعة قبل الطلب
          </h2>
        </div>
        <Accordion
          data-reveal
          className="grid gap-3"
          type="single"
          collapsible
          defaultValue="0"
          dir="rtl"
        >
          {FAQ.map((item, index) => (
            <AccordionItem
              key={item.question}
              value={String(index)}
              className="glass rounded-3xl border-0 px-5 sm:px-7"
            >
              <AccordionTrigger className="gap-4 py-5 text-start font-display text-lg font-bold hover:text-primary hover:no-underline sm:text-xl [&>svg]:size-6 [&>svg]:text-primary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="max-w-xl pb-6 text-base leading-[1.9] text-muted-foreground sm:text-lg">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
