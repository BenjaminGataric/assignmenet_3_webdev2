import { supabase } from "@/app/lib/supabase";
import { acceptSchema } from "@/schema/talk";

interface RouteProps {
  params: Promise<{ id: number }>;
}

