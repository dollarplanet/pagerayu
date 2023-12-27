"use client";

import { signup } from "@/helpers/auth-helper";
import { errorTranslate } from "@/helpers/utils";
import { notEmpty, sameValue, validEmail } from "@/helpers/validators";
import { Button, Card, CardBody, CardHeader, Center, FormControl, FormErrorMessage, FormLabel, Heading, Input, InputGroup, InputLeftElement, Stack, useDisclosure, useToast } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { BiFace, BiLock, BiMailSend, BiSend, BiSolidLockOpen } from "react-icons/bi";

export default function SignupPage () {
  const router = useRouter();
  const { register, getValues, handleSubmit, formState: { errors } } = useForm();
  const [ loading, setLoading ] = useState( false );
  const toast = useToast();
  const passwordHide = useDisclosure();
  const confirmHide = useDisclosure();

  async function onSubmit ( data: any ) {
    toast.closeAll();
    setLoading( true );
    const loader = toast( {
      description: "Mendaftarkan akun",
      status: "loading",
    } );

    try {
      const res = await signup( data );
      if (res.user != null && (res.user.identities?.length ?? 0) == 0) {
        throw new Error("Email already used");
      }
      router.push("/signin");
    } catch ( err: any ) {
      setLoading( false );
      toast( {
        description: errorTranslate(err),
        status: "error",
      } );
    } finally {
      toast.close( loader );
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
          <Heading>Mendaftar</Heading>
        </CardHeader>
        <CardBody>
          <form onSubmit={ handleSubmit( onSubmit ) }>
            <Stack spacing="24px">
              <FormControl isInvalid={ errors.name?.message !== undefined }>
                <FormLabel>Nama</FormLabel>
                <InputGroup>
                  <InputLeftElement>
                    <BiFace />
                  </InputLeftElement>
                  <Input
                    type="text"
                    { ...register( "name", { validate: notEmpty } ) } />
                </InputGroup>
                <FormErrorMessage>{ errors.name?.message as string | undefined }</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={ errors.email?.message !== undefined }>
                <FormLabel>Email</FormLabel>
                <InputGroup>
                  <InputLeftElement>
                    <BiMailSend />
                  </InputLeftElement>
                  <Input
                    type="text"
                    { ...register( "email", { validate: emailValidation } ) } />
                </InputGroup>
                <FormErrorMessage>{ errors.email?.message as string | undefined }</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={ errors.password?.message !== undefined }>
                <FormLabel>Password</FormLabel>
                <InputGroup>
                  <InputLeftElement
                    cursor="pointer"
                    onClick={ passwordHide.onToggle }>
                    { passwordHide.isOpen && <BiSolidLockOpen /> }
                    { !passwordHide.isOpen && <BiLock /> }
                  </InputLeftElement>
                  <Input
                    type={ passwordHide.isOpen ? undefined : "password" }
                    { ...register( "password", { validate: notEmpty } ) } />
                </InputGroup>
                <FormErrorMessage>{ errors.password?.message as string | undefined }</FormErrorMessage>
              </FormControl>

              <FormControl isInvalid={ getValues().password != getValues().confirm }>
                <FormLabel>Konfirmasi Password</FormLabel>
                <InputGroup>
                  <InputLeftElement
                    cursor="pointer"
                    onClick={ confirmHide.onToggle }>
                    { confirmHide.isOpen && <BiSolidLockOpen /> }
                    { !confirmHide.isOpen && <BiLock /> }
                  </InputLeftElement>
                  <Input
                    type={ confirmHide.isOpen ? undefined : "password" }
                    { ...register( "confirm", { validate: sameValue(getValues().password, "Password tidak sama") } ) } />
                </InputGroup>
                <FormErrorMessage>{ errors.confirm?.message as string | undefined }</FormErrorMessage>
              </FormControl>

              <Button
                colorScheme={ loading ? "gray" : "blue" }
                type={ loading ? undefined : "submit" }
                rightIcon={ <BiSend /> }>Daftar</Button>
            </Stack>
          </form>
        </CardBody>
      </Card>
    </Center>
  );
}
