"use client";

import {Pagerayu} from "@/components/pagerayu";
import {Center, Flex, Link, Text} from "@chakra-ui/react";
import Image from "next/image";

export default function() {
  return (
    <Flex direction="column" height="100vh" padding="25px">
      <Pagerayu />
      <Text color="grey">Mohon maaf, terjadi kesalahan pada server.</Text>
      <Link fontSize="0.7rem" href="https://www.freepik.com/free-vector/500-internal-server-error-concept-illustration_13416109.htm">Image by storyset on Freepik</Link>
      <Center flex="1">
        <Image
          alt="Error Image"
          width={500}
          height={500}
          src="/error/500.png" />
      </Center>
    </Flex>
  );
}
