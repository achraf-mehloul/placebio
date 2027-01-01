import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MINERALS, VITAMINS, type Nutrient } from "@/lib/product";

const TAB =
  "h-11 rounded-full px-6 font-display text-base font-semibold text-foreground/85 data-[state=active]:bg-pearl data-[state=active]:text-plum data-[state=active]:shadow-none";

export function Composition() {
  return (
    <div data-reveal className="bg-foil mt-16 rounded-[2.25rem] p-1 lg:mt-24">
      <div className="dark bg-sticker rounded-[2rem] px-5 py-8 text-foreground sm:p-12">
        <Tabs defaultValue="vitamins" dir="rtl">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <h3 className="text-2xl font-extrabold sm:text-4xl">التركيبة، رقمًا برقم</h3>
            <TabsList className="h-auto self-start rounded-full glass p-1">
              <TabsTrigger value="vitamins" className={TAB}>
                الفيتامينات
              </TabsTrigger>
              <TabsTrigger value="minerals" className={TAB}>
                المعادن
              </TabsTrigger>
            </TabsList>
          </div>
          <TabsContent value="vitamins" className="mt-8">
            <NutrientTable items={VITAMINS} />
          </TabsContent>
          <TabsContent value="minerals" className="mt-8">
            <NutrientTable items={MINERALS} />
          </TabsContent>
        </Tabs>
        <p className="mt-8 text-sm text-muted-foreground">
          الكميات لكل قرص، والنسبة من الكمية اليومية المرجعية كما وردت على ملصق المنتج.
        </p>
      </div>
    </div>
  );
}

function NutrientTable({ items }: { items: Nutrient[] }) {
  return (
    <ul className="grid gap-x-14 md:grid-cols-2">
      {items.map((item) => (
        <li key={item.name} className="border-t py-3.5">
          <div className="flex items-baseline gap-4">
            <bdi className="min-w-20 font-display text-lg font-bold">{item.name}</bdi>
            <bdi className="text-muted-foreground">{item.amount}</bdi>
            <bdi dir="ltr" className="ms-auto font-display font-semibold tabular-nums">
              {item.percent}%
            </bdi>
          </div>
          <div
            aria-hidden="true"
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/12"
          >
            <div
              className="bg-foil h-full rounded-full"
              style={{ width: `${Math.min(item.percent, 100)}%` }}
            />
          </div>
        </li>
      ))}
    </ul>
  );
}
