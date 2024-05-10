"use client";

import {signIn} from "@/auth-config";
import {GoogleLogo} from "@/components/google-logo";
import {
  Box,
  Button,
  Card,
  CardBody,
  Center,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Text,
  VStack,
} from "@chakra-ui/react";
import Image from "next/image";
import {BiHelpCircle} from "react-icons/bi";

export default function() {
  return (
    <Box bgColor="gray.50" px={["1rem", "3rem", "5rem"]} py="2rem">
      <Center mb="5rem">
        <VStack>
          <Heading>Katalog Undangan Online</Heading>
          <HStack>
            <BiHelpCircle />
            <Text>Klik tombol "Demo" untuk melihat contoh.</Text>
          </HStack>
          <Button
            mt="1rem"
            onClick={() => signIn("google", {callbackUrl: "/in/dashboard"})}
            leftIcon={<GoogleLogo />}
            variant="outline">
            Masuk dengan Google
          </Button>
        </VStack>
      </Center>

      <Heading mb="1rem" size="lg">Pilihan Tema</Heading>
      <SimpleGrid columns={{base: 2, lg: 4}} gap="2rem">
        {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(() => (
          <Card>
            <CardBody>
              <Flex rounded="lg" overflow="clip" height={["100px", "120px", "150px", "180px"]}>
                <Image style={{objectFit: "cover"}} alt="image" src="/dummy/main.jpg" width={400} height={400} />
              </Flex>
              <Heading size="md" mb="1rem">Luxury</Heading>
              <Flex>
                <Button colorScheme="teal">Buat</Button>
                <Button colorScheme="black" variant="ghost">Demo</Button>
              </Flex>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
    </Box>
  );
}