import { z } from "zod";

const addonSchema = z.object({
  name: z.string().optional(),
  price: z.string().optional(),
});

const ingredientSchema = z.object({
  name: z.string().optional(),
});

export const sizeSchema = z.object({
  name: z.string().optional(),
  price: z.string().optional(),
});

export const productSchema = z.object({
  name: z
    .string({ error: "Məhsul adı tələb olunur" })
    .min(2, "Məhsul adı minimum 2 simvol olmalıdır"),

  description: z.coerce.string().optional(),
  detailedDescription: z.coerce.string().optional(),

  categoryId: z.coerce.number({ error: "Kateqoriya seçilməlidir" }),
  price: z.coerce.number().min(1, { error: "Boş ola bilməz." }),
  stock: z.coerce.number().optional(),
  weight: z.coerce.number().optional(),
  calories: z.coerce.number().optional(),
  preparationTime: z.coerce.string().optional(),
  temperature: z.coerce.string().optional(),
  availability: z.coerce.string().optional(),
  status: z.string().optional(),
  image: z.string().optional(),
  isSpicy: z.boolean().optional(),
  isVegetarian: z.boolean().optional(),
  isVegan: z.boolean().optional(),
  isGlutenFree: z.boolean().optional(),
  isChefRecommendation: z.boolean().optional(),
  isNewItem: z.boolean().optional(),
  isPopular: z.boolean().optional(),

  allergens: z.array(z.string()).optional(),
  addons: z.array(addonSchema),
  ingredients: z.array(ingredientSchema).optional(),
  sizes: z.array(sizeSchema),
});
