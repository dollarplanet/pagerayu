import {Database} from "@/models/supabase_type";
import {createClient} from "@supabase/supabase-js";

export const supclient = createClient<Database>(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
