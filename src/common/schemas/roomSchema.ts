import { z } from "zod";

export const roomSchema = z.object({
  number: z.coerce.number().min(1, "Otaq nömrəsi boş ola bilməz"),
  type: z.string({ error: "Otaq tipi tələb olunur" }),
  floor: z.coerce.number("Mərtəbə boş ola bilməz"),
  availability: z.string({ error: "Boş ola bilməz." }),
  price: z.coerce
    .number("Qiymət boş ola bilməz")
    .min(1, "Qiymət boş ola bilməz"),
  maxGuests: z.coerce
    .number("Qonaq sayı boş ola bilməz")
    .min(1, "Qonaq sayı boş ola bilməz"),
  size: z.coerce
    .number()
    .min(1, "Otaqın sahəsi boş ola bilməz")
    .min(2, "Otaqın sahəsi minumum 2 rəqəm olmalıdır"),
  description: z.string().max(1000, "Açıqlama çox uzundur").optional(),
  amenities: z.array(z.string()).optional(),
  assignedWaiter: z.string().max(100, "Ofisiant adı çox uzundur").optional(),
});
