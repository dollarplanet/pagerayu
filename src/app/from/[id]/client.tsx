"use client";

import {Box} from "@chakra-ui/react";
import {useEffect} from "react";
import {FullInvitation} from "./page";

export default function({url, data}: {url: string, data: FullInvitation}) {
  useEffect(() => {
    console.log(data);
    console.log(url);
  }, []);

  return (
    <Box></Box>
  );
}