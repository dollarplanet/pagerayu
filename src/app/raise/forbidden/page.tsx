"use client";

import {Pagerayu} from "@/components/pagerayu";
import {Center, Flex, Link, Text} from "@chakra-ui/react";
import Image from "next/image";

export default function() {
  return (
    <Flex direction="column" height="100vh" padding="25px">
      <Pagerayu />
      <Text color="grey">Mohon maaf, akses anda ditolak.</Text>
      <Link fontSize="0.7rem" href="https://www.freepik.com/free-vector/403-error-forbidden-concept-illustration_13416125.htm">Image by storyset on Freepik</Link>
      <Center flex="1">
        <Image
          alt="Error Image"
          width={500}
          height={500}
          src="/error/403.png" />
      </Center>
    </Flex>
  );
}
