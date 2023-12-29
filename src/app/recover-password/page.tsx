"use client";

import { recoverPassword } from "@/helpers/auth-helper";
import { errorTranslate } from "@/helpers/utils";
import { passwordValidator, sameValue } from "@/helpers/validators";
import { Button, Card, CardBody, CardHeader, Center, FormControl, FormErrorMessage, FormLabel, Heading, Input, InputGroup, InputLeftElement, Stack, useDisclosure, useToast } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { BiLock, BiSend, BiSolidLockOpen } from "react-icons/bi";

export default function RecoverPasswordPage () {
  const { register, getValues, handleSubmit, formState: { errors } } = useForm();
  const [ loading, setLoading ] = useState( false );
  const toast = useToast();
  const passwordHide = useDisclosure();
  const confirmHide = useDisclosure();
  const router = useRouter();

  async function onSubmit ( data: any ) {
    toast.closeAll();
    setLoading( true );
    const loader = toast( {
      description: "Mereset password",
      status: "loading",
    } );

    try {
      await recoverPassword( data );
      toast( {
        description: "Berhasil mereset password",
        status: "success",
      } );
      router.replace("/signin");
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

  return (
    <Center h="100vh">
      <Card w="md">
        <CardHeader>
          <Heading>Reset Password</Heading>
        </CardHeader>
        <CardBody>
          <form onSubmit={ handleSubmit( onSubmit ) }>
            <Stack spacing="24px">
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
                    { ...register( "password", { validate: passwordValidator } ) } />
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
                rightIcon={ <BiSend /> }>Reset</Button>
            </Stack>
          </form>
        </CardBody>
      </Card>
    </Center>
  );
}
