"use client";

import { recoverRequest } from "@/helpers/auth-helper";
import { errorTranslate } from "@/helpers/utils";
import { notEmpty, validEmail } from "@/helpers/validators";
import { Button, Card, CardBody, CardHeader, Center, FormControl, FormErrorMessage, FormLabel, Heading, Input, InputGroup, InputLeftElement, Stack, useToast } from "@chakra-ui/react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { BiMailSend, BiSend } from "react-icons/bi";

export default function ForgetPasswordPage () {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [ loading, setLoading ] = useState( false );
  const toast = useToast();
  const router = useRouter();

  async function onSubmit ( data: any ) {
    toast.closeAll();
    setLoading( true );
    const loader = toast( {
      description: "Memvalidasi email",
      status: "loading",
    } );

    try {
      await recoverRequest( data ); 
      router.replace("/check-email/pemulihan-password");
    } catch ( err: any ) {
      setLoading( false );
      toast( {
        description: errorTranslate( err ),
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
          <Heading>Lupa Password</Heading>
        </CardHeader>
        <CardBody>
          <form onSubmit={ handleSubmit( onSubmit ) }>
            <Stack spacing="24px">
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

              <Button
                colorScheme={ loading ? "gray" : "blue" }
                type={ loading ? undefined : "submit" }
                rightIcon={ <BiSend /> }>Lanjut</Button>
            </Stack>
          </form>
        </CardBody>
      </Card>
    </Center>
  );
}
