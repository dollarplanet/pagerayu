"use client";
import {
  Box,
  Button,
  Card,
  CardBody,
  Center,
  Flex,
  FormControl,
  FormErrorMessage,
  FormHelperText,
  FormLabel,
  Heading,
  Input,
  Text,
  VStack,
} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import useCreate from "./use-create";
import {zodResolver} from "@hookform/resolvers/zod";
import {zodCreateInvitationForm} from "@/zods/zod-create-invitation";
import useGetData from "./use-get-data";
import Image from "next/image";

export default function() {
  const {handleSubmit, register, formState: {errors}} = useForm({
    resolver: zodResolver(zodCreateInvitationForm),
  });
  const {response, createInvitation} = useCreate();
  const theme = useGetData();

  return (
    <Box>
      <Heading mb="2rem">Buat Undangan</Heading>

      {(theme.response.state == "success") && <Card mb="2rem" maxW="sm">
        <CardBody overflow="clip">
          {theme.response.data?.thumb && <Flex rounded="lg" overflow="clip" height={["100px", "120px", "150px", "180px"]}>
            <Image style={{objectFit: "cover"}} alt="image" src={theme.response.data?.thumb ?? "/dummy/main.jpg"} width={400} height={400} />
          </Flex>}

          {!theme.response.data?.thumb && <Box width="100%" height={["100px", "120px", "150px", "180px"]}>
            <Center>
              <Text transform="rotate(30deg)" fontSize="10rem" color="gray.200" fontWeight="bold">{(theme.response.data?.name ?? "").slice(0, 3)}</Text>
            </Center>
          </Box>}
          <Heading size="md">{theme.response.data?.name}</Heading>
        </CardBody>
      </Card>}

      <form onSubmit={handleSubmit((data: any) => createInvitation(data))}>
        <VStack maxWidth="md" align="stretch" gap="1rem">
          <FormControl isInvalid={errors.man?.message !== undefined}>
            <FormLabel>Nama Lengkap Pria</FormLabel>
            <Input
              type="text"
              {...register("man")} />
            <FormErrorMessage>{errors.man?.message as any}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors.woman?.message !== undefined}>
            <FormLabel>Nama Lengkap Wanita</FormLabel>
            <Input
              type="text"
              {...register("woman")} />
            <FormErrorMessage>{errors.woman?.message as any}</FormErrorMessage>
          </FormControl>
          <FormControl isInvalid={errors.url?.message !== undefined}>
            <FormLabel>URL</FormLabel>
            <FormHelperText>Hanya boleh mengandung huruf, angka, dan tanda pemisah (-)</FormHelperText>
            <Input
              type="text"
              {...register("url")} />
            <FormErrorMessage>{errors.url?.message as any}</FormErrorMessage>
          </FormControl>
          <Button isLoading={response.state == "loading"} colorScheme="teal" type="submit">Buat Undangan</Button>
        </VStack>
      </form>
    </Box>
  );
}