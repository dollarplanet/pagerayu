import {supabase} from "@/helpers/supabase_setting";
import {AuthError, User, UserAppMetadata} from "@supabase/supabase-js";
import {useEffect, useState} from "react";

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

export function useUser() {
  const [data, setData] = useState(undefined as User | undefined | AuthError);

  async function getData() {
    const session = await supabase.auth.getUser();
    if (session.error) {
      setData(session.error);
    } else {
      setData(session.data.user);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return data;
}

interface AppMetadata extends UserAppMetadata {
  admin?: any;
  seller?: any;
  owner?: any;
}

export function useMetadata() {
  const [data, setData] = useState(undefined as AppMetadata | undefined | AuthError);

  async function getData() {
    const session = await supabase.auth.getUser();
    if (session.error) {
      setData(session.error);
    } else {
      setData(session.data.user.app_metadata);
    }
  }

  useEffect(() => {
    getData();
  }, []);

  return data;
}
