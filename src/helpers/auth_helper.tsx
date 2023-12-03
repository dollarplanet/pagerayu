import {supabase} from "@/helpers/supabase_setting";

export async function signin(props: {email: string, password: string}) {
  const {data, error} = await supabase.auth.signInWithPassword({
    email: props.email,
    password: props.password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
