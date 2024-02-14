"use client";

import {Pagerayu} from "@/components/pagerayu";
import {Center, Flex, Link, Text} from "@chakra-ui/react";
import Image from "next/image";

export default function() {
  return (
    <Flex direction="column" height="100vh" padding="25px">
      <Pagerayu />
      <Text color="grey">Mohon maaf, halaman tidak ditemukan.</Text>
      <Link fontSize="0.7rem" href="https://www.freepik.com/free-vector/404-error-with-portals-concept-illustration_20602753.htm">Image by storyset on Freepik</Link>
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
