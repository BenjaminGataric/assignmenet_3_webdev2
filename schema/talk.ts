import { z } from "zod";

// zod schema for a movie, used on the form (client) and in the API routes (server)
// so the same rules are checked on both sides
export const movieSchema = z.object({
  name: z.string().min(1, { error: "Movie must have a title" }),
  // trims each actor name, drops empty boxes, then makes sure at least one is left
  actorname: z
    .array(z.string())
    .transform((actors) => actors.map((actor) => actor.trim()).filter(Boolean))
    .refine((actors) => actors.length > 0, {
      error: "Enter at least one actor",
    }),
  // release date from the date input, stored as a string like "2015-09-30"
  year: z.string(),
});

// TypeScript type generated from the schema so the form fields stay in sync
export type MovieSchema = z.infer<typeof movieSchema>;

// leftover schema from the talks template, not used anywhere in the movie app
export const acceptSchema = z.object({
  accepted: z.boolean({ error: "Must be true or false" }),
});
