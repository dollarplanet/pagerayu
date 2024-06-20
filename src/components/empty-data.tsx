import {Center, Stack, VStack, Flex, Text} from "@chakra-ui/react";
import Link from "next/link";
import Image from "next/image";

export function EmptyData() {
  return (
    <Center pt="1rem" height="100%" flex="1">
      <Stack
        gap="3rem"
        align="center"
        direction={["column", "column", "row"]}>
        <VStack fontSize="0.5rem" align="start">
          <Image
            alt="Image"
            width={300}
            height={300}
            src="/image/empty.png" />
          <Link prefetch={false} href="https://www.freepik.com/free-vector/empty-concept-illustration_18840616.htm">Image by storyset on Freepik</Link>
        </VStack>
        <Flex textAlign="center" direction="column" align={["center", "center", "start"]}>
          <Text color="grey" fontWeight="bold">Kosong</Text>
          <Text color="grey">data tidak ditemukan</Text>
        </Flex>
      </Stack>
    </Center>
  );
}