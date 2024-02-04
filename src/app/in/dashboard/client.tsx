"use client";

import { Button, Center, Text, VStack } from "@chakra-ui/react";
import Link from "next/link";

export default function() {
  return (
    <Center height="100%">
      <VStack>
        <Text>
          Selamat datang
        </Text>
        <Link href="/in/invitation">
          <Button>
            Buat Undangan
          </Button>
        </Link>
      </VStack>
    </Center>
  );
}