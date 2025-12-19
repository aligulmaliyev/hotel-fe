import { z } from "zod";

export const categorySchema = z.object({
  name: z.string().nonempty({
    error: "Kateqoriya adı tələb olunur",
  }),

  description: z.string(),

  status: z
    .string({
      error: "Status tələb olunur",
    })
    .nonempty({
      error: "Status tələb olunur",
    }),
});
