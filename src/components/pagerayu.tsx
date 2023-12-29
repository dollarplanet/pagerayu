"use client";

import {Box, HStack, Text} from "@chakra-ui/react";
import Link from "next/link";

export function Pagerayu() {
  return (
    <Box>
      <Link href="/">
        <HStack
          gap="0"
          align="end">
          <Text
            fontSize="1.5rem"
            fontWeight="bold">Pagerayu</Text>
          <Text
            marginBottom="4px"
            fontSize="0.8rem">.com</Text>
        </HStack>
      </Link>
    </Box>
  );
}
