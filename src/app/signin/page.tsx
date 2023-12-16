"use client";

import {signin} from "@/helpers/auth-helper";
import {notEmpty, validEmail} from "@/helpers/validators";
import {Button, Card, CardBody, CardHeader, Center, FormControl, FormErrorMessage, FormLabel, Heading, Input, InputGroup, InputLeftElement, Stack, useToast} from "@chakra-ui/react";
import {useRouter} from "next/navigation";
import {useState} from "react";
import {useForm} from "react-hook-form";
import {BiLock, BiMailSend, BiSend} from "react-icons/bi";

export default function SigninPage() {
  const router = useRouter();
  const {register, handleSubmit, formState: {errors}} = useForm();
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  async function onSubmit(data: any) {
    try {
      setLoading(true);
      toast({
        description: "Memasuki sistem",
        status: "loading",
      });
      const res = await signin(data);
      setLoading(false);
      toast.closeAll();
      switch (res.session.user.app_metadata.role) {
        case "owner":
          router.push("/owner");
          break;
        case "admin":
          router.push("/admin");
          break;
        case "seller":
          router.push("/invitation");
          break;
        default:
          toast({
            description: "Akun anda belum melakukan verifikasi keaslian. Hubungi admin untuk penanganan lebih lanjut",
            status: "error",
          });
          break;
      }
    } catch (err: any) {
      toast.closeAll();
      setLoading(false);
      toast({
        description: err.toString(),
        status: "error",
      });
    }
  }

  const emailValidation = {
    empty: notEmpty,
    notValid: validEmail,
  };

  return (
    <Center h="100vh">
      <Card w="md">
        <CardHeader>
          <Heading>Signin</Heading>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)}>
            <Stack spacing="24px">
              <FormControl isInvalid={errors.email?.message !== undefined}>
                <FormLabel>Email</FormLabel>
                <InputGroup>
                  <InputLeftElement>
                    <BiMailSend />
                  </InputLeftElement>
                  <Input
                    type="text"
                    {...register("email", {validate: emailValidation})} />
                </InputGroup>
                <FormErrorMessage>{errors.email?.message as string | undefined}</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={errors.password?.message !== undefined}>
                <FormLabel>Password</FormLabel>
                <InputGroup>
                  <InputLeftElement>
                    <BiLock />
                  </InputLeftElement>
                  <Input
                    type="password"
                    {...register("password", {validate: notEmpty})} />
                </InputGroup>
                <FormErrorMessage>{errors.password?.message as string | undefined}</FormErrorMessage>
              </FormControl>

              <Button
                colorScheme={loading ? "gray" : "blue"}
                type={loading ? undefined : "submit"}
                rightIcon={<BiSend />}>Masuk</Button>
            </Stack>
          </form>
        </CardBody>
      </Card>
    </Center>
  );
}
