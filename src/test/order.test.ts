import { expect, it } from "vitest";

import { ORDER_URL } from "@/lib/order";

it("opens the client's WhatsApp number with the agreed order message", () => {
  const url = new URL(ORDER_URL);

  expect(url.origin + url.pathname).toBe("https://wa.me/213562975596");
  expect(url.searchParams.get("text")).toBe(
    "السلام عليكم، أريد طلب المنتج بسعر 3999 دج. من فضلكم أرسلوا لي تفاصيل الطلب.",
  );
});
