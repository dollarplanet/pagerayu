"use client";

import { signin } from "@/helpers/auth-helper";
import { supclient } from "@/helpers/supabase-setting";
import { errorTranslate } from "@/helpers/utils";
import { notEmpty, validEmail } from "@/helpers/validators";
import { AbsoluteCenter, Box, Button, Card, CardBody, CardHeader, Center, Divider, FormControl, FormErrorMessage, FormLabel, Heading, Input, InputGroup, InputLeftElement, Link, Stack, Text, useDisclosure, useToast } from "@chakra-ui/react";
import { User } from "@supabase/supabase-js";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { BiLock, BiMailSend, BiSend, BiSolidLockOpen } from "react-icons/bi";

export default function SigninPage () {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [ loading, setLoading ] = useState( false );
  const toast = useToast();
  const [ user, setUser ] = useState( undefined as User | undefined );
  const passwordHide = useDisclosure();

  useEffect( () => {
    checkUser();
  }, [] );

  async function checkUser () {
    const { data } = await supclient.auth.getUser();

    if ( data.user !== null ) {
      setUser( data.user );
    }
  }

  async function onSubmit ( data: any ) {
    toast.closeAll();
    setLoading( true );
    const loader = toast( {
      description: "Memasuki sistem",
      status: "loading",
    } );

    try {
      const res = await signin( data );
      switch ( res.session.user.app_metadata.role ) {
        case "owner":
          router.push( "/owner" );
          break;
        case "admin":
          router.push( "/admin" );
          break;
        case "seller":
          router.push( "/invitation" );
          break;
        default:
          setLoading( false );
          toast( {
            description: "Akun anda belum melakukan verifikasi keaslian. Hubungi admin untuk penanganan lebih lanjut",
            status: "error",
          } );
          break;
      }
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

  async function continueSession () {
    switch ( user?.app_metadata.role ) {
      case "owner":
        router.push( "/owner" );
        break;
      case "admin":
        router.push( "/admin" );
        break;
      case "seller":
        router.push( "/invitation" );
        break;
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
          <Heading>Masuk</Heading>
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

              <Link
                href="/forget-password"
                fontSize="0.8rem">Lupa Password</Link>

              <Button
                colorScheme={ loading ? "gray" : "blue" }
                type={ loading ? undefined : "submit" }
                rightIcon={ <BiSend /> }>Lanjut</Button>

              <Link
                href="/signup"
                width="100%">
                <Button
                  width="100%"
                  colorScheme="gray">Daftar</Button>
              </Link>

              { user && <Box position='relative' padding='5'>
                <Divider />
                <AbsoluteCenter bg='white' px='4'>
                  Atau
                </AbsoluteCenter>
              </Box> }

              { user && <Button
                onClick={ continueSession }
                fontSize="0.8rem">
                <Text noOfLines={ 1 }>
                  Lanjutkan sebagai { user.email }
                </Text>
              </Button> }
            </Stack>
          </form>
        </CardBody>
      </Card>
    </Center>
  );
}
