import { supabase } from "@/app/lib/supabase";
import { movieSchema } from "@/schema/talk";

// in this Next.js version params is a Promise, so it has to be awaited
interface RouteProps {
  params: Promise<{ id: string }>;
}

// PATCH /api/talks/:id
// updates one movie after checking the new values with the same zod schema
export const PATCH = async (request: Request, { params }: RouteProps) => {
  const id = Number((await params).id);
  const result = movieSchema.safeParse(await request.json());

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  const { data, error } = await supabase
    .from("talks")
    .update(result.data)
    .eq("id", id)
    .select()
    .maybeSingle();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return Response.json({ error: "There are no Movies." });
  }

  return Response.json(data);
};

// DELETE /api/talks/:id
// removes one movie, .select() returns the deleted row so we can tell if it existed
export const DELETE = async (request: Request, { params }: RouteProps) => {
  const id = Number((await params).id);
  const { data, error } = await supabase
    .from("talks")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    // nothing was deleted, so that id doesn't exist
    return Response.json({ error: "There are no Movies." }, { status: 404 });
  }
  return Response.json({ message: "Movie has been deleted." });
};
