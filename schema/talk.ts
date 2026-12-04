import { z } from "zod";

export const movieSchema = z.object({
  name: z.string().min(1, { error: "Movie must have a title" }),
  actorname: z
    .array(z.string())
    .transform((actors) => actors.map((actor) => actor.trim()).filter(Boolean))
    .refine((actors) => actors.length > 0, {
      error: "Enter at least one actor",
    }),
  year: z.string(),
});

export type MovieSchema = z.infer<typeof movieSchema>;

export const acceptSchema = z.object({
  accepted: z.boolean({ error: "Must be true or false" }),
});
