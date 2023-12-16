import {createClient} from "@supabase/supabase-js";

export const supserver = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.SERIVCE_ROLE_KEY!);
