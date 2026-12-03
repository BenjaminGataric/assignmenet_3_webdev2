import { supabase } from "@/app/lib/supabase";
import { acceptSchema } from "@/schema/talk";

interface RouteProps {
  params: Promise<{ id: number }>;
}

export const PATCH = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;

  const body = await request.json();
  const result = acceptSchema.safeParse(body);

  if (!result.success) {
    return Response.json(
      { error: result.error.issues[0].message },
      { status: 400 },
    );
  }

  const { data, error } = await supabase
    .from("talks")
    .update({ accepted: result.data.accepted })
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return Response.json({ error: "There is no Movies." });
  }

  return Response.json(data[0]);
};

export const DELETE = async (request: Request, { params }: RouteProps) => {
  const { id } = await params;
  const { data, error } = await supabase
    .from("talks")
    .delete()
    .eq("id", id)
    .select();

  if (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
  if (data.length === 0) {
    return Response.json({ error: "There is no Movies." }, { status: 404 });
  }
  return Response.json({ message: "Movie has been deleted." });
};
