import { movieSchema } from "@/schema/talk";
import { supabase } from "@/app/lib/supabase";

export const GET = async () => {
  const { data, error } = await supabase.from("talks").select("*").order("id");
  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  return Response.json(data);
};

export const POST = async (request: Request) => {
  const body = await request.json();
  const result = movieSchema.safeParse(body);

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
  return Response.json(data, { status: 201 });
};
