import { movieSchema } from "@/schema/talk";
import { supabase } from "@/app/lib/supabase";

// GET /api/talks
// returns every movie in the table, sorted by id
export const GET = async () => {
  const { data, error } = await supabase.from("talks").select("*").order("id");
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data);
};

// POST /api/talks
// validates the new movie with zod, then inserts it and returns the created row
export const POST = async (request: Request) => {
  const body = await request.json();
  const result = movieSchema.safeParse(body);

  // bad input -> send back the first validation message with a 400
  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  const { data, error } = await supabase
    .from("talks")
    .insert(result.data)
    .select()
    .single();
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  // 201 = created
  return Response.json(data, { status: 201 });
};
