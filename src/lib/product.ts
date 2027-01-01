/** Every figure here is copied from the product's printed label. */
export type Nutrient = { name: string; amount: string; percent: number };

export const VITAMINS: Nutrient[] = [
  { name: "A", amount: "800 مكغ", percent: 100 },
  { name: "B1", amount: "1.1 مغ", percent: 91.6 },
  { name: "B2", amount: "1.4 مغ", percent: 116 },
  { name: "B3 (PP)", amount: "16 مغ نياسين", percent: 106 },
  { name: "B5", amount: "6 مغ", percent: 120 },
  { name: "B6", amount: "1.4 مغ", percent: 107 },
  { name: "B8", amount: "0.05 مغ", percent: 166 },
  { name: "B9", amount: "200 مكغ", percent: 50 },
  { name: "B12", amount: "2.5 مكغ", percent: 104 },
  { name: "C", amount: "80 مغ", percent: 80 },
  { name: "D3", amount: "5 مكغ", percent: 100 },
  { name: "E", amount: "12 مغ", percent: 100 },
];

export const MINERALS: Nutrient[] = [
  { name: "الكروم", amount: "20 مكغ", percent: 50 },
  { name: "النحاس", amount: "1 مغ", percent: 111 },
  { name: "الحديد", amount: "14 مغ", percent: 63.6 },
  { name: "المغنيزيوم", amount: "57 مغ", percent: 18.4 },
  { name: "المنغنيز", amount: "1 مغ", percent: 33 },
  { name: "الموليبدان", amount: "50 مكغ", percent: 111 },
  { name: "السيلينيوم", amount: "50 مكغ", percent: 83.3 },
  { name: "الزنك", amount: "10 مغ", percent: 71.4 },
];

export const GALLERY = [
  { src: "/images/placebio-pouring.webp", alt: "الحبّات وهي تنزل من عبوة Placebio" },
  { src: "/images/placebio-smoke.webp", alt: "عبوة Placebio على حجر داكن وسط دخان خفيف" },
  {
    src: "/images/placebio-bottle-light.webp",
    alt: "عبوة Placebio على طاولة بيضاء وحولها الحبّات",
  },
  { src: "/images/placebio-in-hand.webp", alt: "عبوة Placebio محمولة باليد" },
  { src: "/images/placebio-pouring-dark.webp", alt: "حبّات Placebio تتساقط على سطح داكن" },
  { src: "/images/placebio-tablets-front.webp", alt: "عبوة Placebio من الأمام والحبّات أمامها" },
  { src: "/images/placebio-tablets-glass.webp", alt: "حبّات Placebio على سطح زجاجي عاكس" },
  { src: "/images/placebio-closeup-dark.webp", alt: "لقطة قريبة لملصق عبوة Placebio" },
];

export const FAQ = [
  {
    question: "ما هو Placebio؟",
    answer:
      "مكمّل غذائي يجمع 12 فيتامينًا و8 معادن. يدعم نظامك الغذائي، ويرافق من اختار طريق التعافي إلى جانب المتابعة الطبية والنفسية.",
  },
  {
    question: "هل هو دواء أو علاج للإدمان؟",
    answer:
      "لا. Placebio مكمّل غذائي وليس دواءً، ولا يعوّض العلاج. إذا كنت تعاني من الإدمان أو من أعراض الانسحاب فتحدّث مع طبيب، ولا توقف أي علاج موصوف لك دون استشارته.",
  },
  {
    question: "ماذا أجد داخل العبوة؟",
    answer:
      "عبوة زجاجية فيها 30 حبّة. كمية كل فيتامين ومعدن مكتوبة على الملصق، وتجدها كاملة في جدول التركيبة في هذه الصفحة.",
  },
  {
    question: "كيف أستعمله؟",
    answer:
      "اسألنا عن طريقة الاستعمال عبر واتساب قبل أن تبدأ. وإذا كنت تتناول دواءً، أو لديك مرض مزمن، أو كنتِ حاملًا أو مرضعًا، فاستشر الطبيب أو الصيدلي أولًا.",
  },
  {
    question: "كم سعره؟",
    answer: "السعر 3999 دج.",
  },
  {
    question: "كيف يتم التوصيل والدفع؟",
    answer:
      "نتفق معك على كل شيء في محادثة واتساب: ولايتك، وتكلفة التوصيل ومدته، وطريقة الدفع. ولا يوجد أي دفع على هذه الصفحة.",
  },
];
