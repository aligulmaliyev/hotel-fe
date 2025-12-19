import { z } from "zod";

export const waiterSchema = z.object({
  fullname: z
    .string()
    .min(1, { error: "Ad və soyad tələb olunur." })
    .min(3, { error: "Ad 3 hərfdən az ola bilməz." }),

  username: z
    .string()
    .min(1, { error: "İstifadəçi adı tələb olunur." })
    .min(3, { error: "İstifadəçi adı 3 hərfdən az ola bilməz." }),

  phone: z
    .string()
    .nonempty("Telefon nömrəsi tələb olunur")
    .regex(/\d{9}$/, 'Telefon nömrəsi "+994xxxxxxxxx" formatında olmalıdır')
    .max(9, "Telefon nömrəsi 9 rəqəmdən ibarət olmalıdır")
    .min(9, "Telefon nömrəsi 9 rəqəmdən az olmamalıdır")
    .refine(
      (val) =>
        val.startsWith("50") ||
        val.startsWith("51") ||
        val.startsWith("55") ||
        val.startsWith("70") ||
        val.startsWith("77") ||
        val.startsWith("99"),
      {
        message: "Telefon nömrəsi 50, 51, 55, 70, 77 və ya 99 ilə başlamalıdır",
      }
    )
    .transform((val) => `+994${val}`),

  salary: z.coerce.number().min(1, { error: "Maaş tələb olunur." }),

  experience: z.coerce.number().min(1, { error: "Təcrübə tələb olunur." }),

  shift: z.string({ error: "Növbə seçilməlidir." }),

  position: z.string({ error: "Vəzifə seçilməlidir." }),

  accountStatus: z.string({ error: "Hesab statusu boş ola bilməz." }),

  waiterStatus: z.string({ error: "Ofisiant statusu boş ola bilməz." }),

  notes: z.string().optional(),
  
  hireDate: z.coerce.date({ error: "Tarix seçilməlidir" }),
});
