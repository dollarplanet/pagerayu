"use client";

import {Box, HStack, Text} from "@chakra-ui/react";
import Image from "next/image";
import Link from "next/link";

export function Pagerayu() {
  return (
    <Box>
      <Link prefetch={false} href="/">
        <HStack
          gap="0.5rem"
          align="center">
          <Box width="2rem" height="2rem">
            <Image
              alt="logo"
              width={50}
              height={50}
              src="/logo-b.png" />
          </Box>
          <Text
            fontSize="1.2rem"
            fontWeight="500">Pagerayu</Text>
        </HStack>
      </Link>
    </Box>
  );
}
