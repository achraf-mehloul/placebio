import { cva, type VariantProps } from "class-variance-authority";
import type { ReactNode } from "react";

import { WhatsAppIcon } from "@/components/landing/brand";
import { ORDER_URL } from "@/lib/order";
import { cn } from "@/lib/utils";

const orderButton = cva(
  "group inline-flex items-center justify-center gap-3 rounded-full font-display font-bold whitespace-nowrap active:scale-[0.97]",
  {
    variants: {
      variant: {
        foil: "bg-foil-bright text-plum glass-rim hover:-translate-y-0.5",
        violet:
          "bg-primary text-primary-foreground shadow-lift transition duration-300 hover:-translate-y-0.5 hover:bg-foreground",
        pearl:
          "bg-pearl text-plum transition duration-300 hover:-translate-y-0.5 hover:bg-mint-light",
      },
      size: {
        sm: "h-11 px-5 text-sm",
        lg: "h-15 px-8 text-lg",
      },
    },
    defaultVariants: { variant: "foil", size: "lg" },
  },
);

type OrderButtonProps = VariantProps<typeof orderButton> & {
  className?: string;
  children?: ReactNode;
};

export function OrderButton({
  variant,
  size,
  className,
  children = "اطلب الآن",
}: OrderButtonProps) {
  return (
    <a
      href={ORDER_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(orderButton({ variant, size }), className)}
    >
      <WhatsAppIcon className={size === "sm" ? "size-4.5" : "size-6"} />
      {children}
      <span className="sr-only">عبر واتساب، يفتح في نافذة جديدة</span>
    </a>
  );
}
