"use client";
import {
  Box,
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
  useToast,
  VStack,
} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {zodCreateInvitationForm} from "@/zods/zod-create-invitation";
import Image from "next/image";
import {ArrayElement} from "@/helpers/utils";
import {useRouter} from "next/navigation";
import {FormButton} from "@/components/form-button";
import createInvitationAction from "./create-invitation-action";
import getKatalogAction from "@/app/katalog/get-katalog-action";

type Props = {
  theme: ArrayElement<Awaited<ReturnType<typeof getKatalogAction>>>
}

export default function({theme}: Props) {
  const {register, formState: {errors, isValid}, getValues} = useForm({
    resolver: zodResolver(zodCreateInvitationForm),
  });
  const toast = useToast();
  const router = useRouter();

  const handleAction = async () => {
    if(!isValid) return;

    const res = await createInvitationAction({
      ...getValues(),
      theme: theme.id,
    });

    if(res.done) {
      router.push("/in/invitation");
      router.refresh();
      return;
    }

    if(res.error) {
      toast({
        description: res.error,
        status: "error",
      });
    }
  };

  return (
    <Box>
      <Heading mb="2rem">Buat Undangan</Heading>

      <Card mb="2rem" maxW="sm">
        <CardBody overflow="clip">
          {theme.thumb && <Flex rounded="lg" overflow="clip" height={["100px", "120px", "150px", "180px"]}>
            <Image style={{objectFit: "cover"}} alt="image" src={theme.thumb ?? "/dummy/main.jpg"} width={400} height={400} />
          </Flex>}

          {!theme.thumb && <Box width="100%" height={["100px", "120px", "150px", "180px"]}>
            <Center>
              <Text transform="rotate(30deg)" fontSize="10rem" color="gray.200" fontWeight="bold">{(theme.name ?? "").slice(0, 3)}</Text>
            </Center>
          </Box>}
          <Heading size="md">{theme.name}</Heading>
        </CardBody>
      </Card>

      <form action={handleAction}>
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
          <FormButton>Buat Undangan</FormButton>
        </VStack>
      </form>
    </Box>
  );
}