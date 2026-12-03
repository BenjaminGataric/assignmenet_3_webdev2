import { z } from "zod";

export const movieSchema = z.object({
  name: z.string().min(1, { error: "Movie must have a title" }),
  actorName: z.array(z.string().nonempty("Must have an actor")),
  year: z.string(),
});

export type MovieSchema = z.infer<typeof movieSchema>;

export const acceptSchema = z.object({
  accepted: z.boolean({ error: "Must be true or false" }),
});
