"use client";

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
import useGetData from "./use-get-data";
import {useSession, signIn} from "next-auth/react";
import {money} from "@/helpers/utils";
import {useRouter} from "next/navigation";
import Link from "next/link";

export default function() {
  const {response} = useGetData();
  const {status, data} = useSession();
  const router = useRouter();

  const onCreate = (id: number) => {
    if (status == "authenticated") {
      router.push("/in/create?id=" + id);
    } else {
      signIn("google", {callbackUrl: "/in/create?id=" + id});
    }
  };

  return (
    <Box minH="100vh" bgColor="gray.50" px={["1rem", "3rem", "5rem"]} py="2rem">
      <Center mb="5rem">
        <VStack>
          <Heading>Katalog Undangan Online</Heading>
          <HStack>
            <BiHelpCircle />
            <Text>Klik tombol "Demo" untuk melihat contoh.</Text>
          </HStack>
          {(status == "unauthenticated") && <Button
            mt="1rem"
            onClick={() => signIn("google", {callbackUrl: "/in/dashboard"})}
            leftIcon={<GoogleLogo />}
            variant="outline">
            Masuk dengan Google
          </Button>}
        </VStack>
      </Center>

      <Heading mb="1rem" size="lg">Pilihan Tema</Heading>
      <SimpleGrid columns={{base: 2, lg: 4}} gap="2rem">
        {(response.state == "success") && (status != "loading") && response.data?.map((val) => (
          <Card key={val.id}>
            <CardBody>
              <Flex rounded="lg" overflow="clip" height={["100px", "120px", "150px", "180px"]}>
                <Image style={{objectFit: "cover"}} alt="image" src={val.thumb ?? "/dummy/main.jpg"} width={400} height={400} />
              </Flex>
              <Heading size="md">{val.name}</Heading>
              {((status == "unauthenticated") || (data?.role == "consumer")) && <Box>
                <Text fontSize="x-small" color="gray" textDecoration="line-through">{money(110000)}</Text>
                <Text>{money(70000)}</Text>
              </Box>}
              <Flex mt="1rem">
                <Button onClick={() => onCreate(val.id)} colorScheme="teal">Buat</Button>
                <Link href={val.demo ?? "/"}><Button colorScheme="black" variant="ghost">Demo</Button></Link>
              </Flex>
            </CardBody>
          </Card>
        ))}
      </SimpleGrid>
    </Box>
  );
}