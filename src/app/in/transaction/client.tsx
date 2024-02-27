"use client";

import {useEffect} from "react";
import useGetData from "./use-get-data";

export default function() {
  const {response} = useGetData();

  useEffect(() => {console.log(response);}, [response]);

  return <div></div>;
}