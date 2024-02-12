"use client";

import {Pagerayu} from "@/components/pagerayu";
import {Center, Flex, Text} from "@chakra-ui/react";
import Image from "next/image";

export default function() {
  return (
    <Flex direction="column" height="100vh" padding="25px">
      <Pagerayu />
      <Text color="grey">Mohon maaf, halaman tidak ditemukan.</Text>
      <Center flex="1">
        <Image
          alt="Error Image"
          width={500}
          height={500}
          src="/error/404.png" />
      </Center>
    </Flex>
  );
}
