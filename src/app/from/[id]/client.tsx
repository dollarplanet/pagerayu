"use client";

import {Box} from "@chakra-ui/react";
import {useEffect} from "react";

export default function({url, data}: {url: string, data: any}) {
  useEffect(() => {
    console.log(data);
    console.log(url);
  }, []);

  return (
    <Box></Box>
  );
}