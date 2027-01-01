import type { ReactNode } from "react";

import { FoilArcs } from "@/components/landing/brand";
import { OrderButton } from "@/components/landing/order-button";
import { ORDER_MESSAGE } from "@/lib/order";
import { cn } from "@/lib/utils";

export function Steps() {
  return (
    <section id="order" className="bg-secondary">
      <div className="glow-light">
        <div className="mx-auto max-w-6xl px-5 py-16 lg:py-28">
          <h2
            data-reveal
            className="text-3xl leading-snug font-extrabold sm:text-5xl sm:leading-[1.3] lg:text-center"
          >
            ثلاث خطوات بسيطة للطلب.
          </h2>

          <div data-reveal className="relative mt-12 lg:mt-20">
            <JourneyPath />
            <ol className="relative grid gap-12 lg:grid-cols-3 lg:gap-10">
              <Step number={1} title="اضغط على زر الطلب">
                أي زر «اطلب الآن» في هذه الصفحة يفتح محادثة واتساب مباشرة.
              </Step>
              <Step number={2} title="تواصل معنا عبر واتساب" className="lg:mt-24">
                الرسالة مكتوبة وجاهزة، ما عليك إلا إرسالها.
                <span className="mt-4 block rounded-3xl rounded-ss-md glass px-5 py-3.5 text-[0.95rem] text-foreground">
                  {ORDER_MESSAGE}
                </span>
              </Step>
              <Step number={3} title="أكّد طلبك وانتظر التواصل معك">
                نتفق معك على التوصيل والدفع داخل المحادثة نفسها.
              </Step>
            </ol>
          </div>

          <div data-reveal className="mt-14 lg:mt-16 lg:text-center">
            <OrderButton variant="violet" className="max-sm:w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}

type StepProps = { number: number; title: string; children: ReactNode; className?: string };

function Step({ number, title, children, className }: StepProps) {
  return (
    <li
      className={cn(
        "grid grid-cols-[5rem_minmax(0,1fr)] gap-5 lg:block lg:px-4 lg:text-center",
        className,
      )}
    >
      <span className="relative grid size-20 place-items-center rounded-full bg-primary glass-rim font-display text-3xl font-extrabold text-primary-foreground lg:mx-auto lg:size-28 lg:text-4xl">
        <FoilArcs className="absolute inset-1" />
        {number}
      </span>
      <div className="lg:mt-6">
        <h3 className="text-xl font-bold sm:text-2xl">{title}</h3>
        <div className="mt-2 text-muted-foreground sm:text-lg">{children}</div>
      </div>
    </li>
  );
}

/** A winding dotted trail, vertical on phones and sweeping right to left on desktop. */
function JourneyPath() {
  return (
    <>
      <span
        aria-hidden="true"
        className="absolute inset-y-4 start-10 w-0 border-s-3 border-dotted border-mint-deep lg:hidden dark:border-mint"
      />
      <svg
        viewBox="0 0 1200 220"
        preserveAspectRatio="none"
        fill="none"
        aria-hidden="true"
        className="journey-path absolute inset-x-0 top-0 hidden h-55 w-full text-mint-deep lg:block dark:text-mint"
      >
        <path
          d="M1200 20C1120 20 1060 56 1000 56C840 56 760 152 600 152C440 152 360 56 200 56C140 56 80 20 0 20"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray="0.1 15"
        />
      </svg>
    </>
  );
}
