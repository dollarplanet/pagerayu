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
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import Image from "next/image";
import {BiHelpCircle, BiSolidEnvelope} from "react-icons/bi";
import useGetData from "./use-get-data";
import {useSession, signIn} from "next-auth/react";
import {money} from "@/helpers/utils";
import {useRouter} from "next/navigation";
import {FullScreenMessage} from "@/components/full-screen-message";

export default function() {
  const {response} = useGetData();
  const {status, data} = useSession();
  const router = useRouter();

  const onCreate = (id: number) => {
    if(status == "authenticated") {
      router.push("/in/create?id=" + id);
    } else {
      signIn("google", {callbackUrl: "/in/create?id=" + id});
    }
  };

  return (
    <Box>
      {((status == "loading") || (response.state == "loading")) && <Box position="absolute" width="100%" height="100vh">
        <FullScreenMessage messageType="loading">Mohon Tunggu</FullScreenMessage>
      </Box>}
      <Box minH="100vh" bgColor="gray.50" px={["1rem", "3rem", "5rem"]} py="2rem">
        <Center>
          <VStack>
            <Heading size="sm" textAlign="center">Katalog Undangan Digital</Heading>
            <HStack>
              <BiHelpCircle />
              <Text fontSize="small">Klik tombol "Contoh" untuk melihat contoh.</Text>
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
        <Heading mt="3rem" mb="1rem" size="lg">Pilihan Tema</Heading>
        <SimpleGrid columns={{base: 2, lg: 4}} gap="2rem">
          {(response.state == "success") && (status != "loading") && response.data?.map((val) => (
            <Card shadow="0" key={val.id}>
              <CardBody overflow="clip">
                {val.thumb && <Flex rounded="lg" overflow="clip" height={["100px", "120px", "150px", "180px"]}>
                  <Image style={{objectFit: "cover"}} alt="image" src={val.thumb ?? "/dummy/main.jpg"} width={400} height={400} />
                </Flex>}

                {!val.thumb && <Box width="100%" height={["100px", "120px", "150px", "180px"]}>
                  <Center>
                    <Text transform="rotate(30deg)" fontSize="10rem" color="gray.200" fontWeight="bold">{(val.name ?? "").slice(0, 3)}</Text>
                  </Center>
                  </Box>}
                <Heading size="md">{val.name}</Heading>
                {((status == "unauthenticated") || (data?.role == "consumer")) && <Box>
                  <Text fontSize="x-small" color="gray" textDecoration="line-through">{money(110000)}</Text>
                  <Text>{money(70000)}</Text>
                </Box>}
                <Stack align="stretch" direction={["column", "column", "row"]} gap="5px" mt="1rem">
                  <Button leftIcon={<BiSolidEnvelope />} onClick={() => onCreate(val.id)} colorScheme="teal">Buat</Button>
                  {/* <Link style={{width: "100%"}} href={val.demo ?? "/"}><Button width="100%" leftIcon={<MdVisibility />} colorScheme="gray">Contoh</Button></Link> */}
                </Stack>
              </CardBody>
            </Card>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}