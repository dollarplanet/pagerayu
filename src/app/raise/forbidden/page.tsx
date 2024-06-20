"use client";

import {Pagerayu} from "@/components/pagerayu";
import {Center, Flex, Stack, Text, VStack} from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";

export default function() {
  return (
    <Flex direction="column" height="100vh" padding="25px">
      <Pagerayu />
      <Center flex="1">
        <Stack
          gap="3rem"
          align="center"
          direction={["column", "column", "row"]}>
          <VStack fontSize="0.5rem" align="start">
            <Image
              alt="Error Image"
              width={300}
              height={300}
              src="/image/403.png" />
            <Link prefetch={false} href="https://www.freepik.com/free-vector/403-error-forbidden-concept-illustration_13416125.htm">Image by storyset on Freepik</Link>
          </VStack>
          <Flex direction="column" align={["center", "center", "start"]}>
            <Text color="grey" fontWeight="bold">Mohon maaf</Text>
            <Text color="grey">akses anda ditolak</Text>
          </Flex>
        </Stack>
      </Center>
    </Flex>
  );
}
