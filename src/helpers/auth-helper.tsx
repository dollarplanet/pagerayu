import {supclient} from "@/helpers/supabase-setting";
import {AuthError, User, UserAppMetadata} from "@supabase/supabase-js";
import {useEffect, useState} from "react";

export async function signin(props: {email: string, password: string}) {
  const {data, error} = await supclient.auth.signInWithPassword({
    email: props.email,
    password: props.password,
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export async function signup(props: {email: string, password: string, name: string}) {
  const {data, error} = await supclient.auth.signUp({
    email: props.email,
    password: props.password,
    options: {
      data: {
        name: props.name,
      }
    }
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}

export function useUser() {
  const [data, setData] = useState(undefined as User | undefined | AuthError);

  async function getData() {
    const session = await supclient.auth.getUser();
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

export function useMetadata() {
  const [data, setData] = useState(undefined as UserAppMetadata | undefined | AuthError);

  async function getData() {
    const session = await supclient.auth.getUser();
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
