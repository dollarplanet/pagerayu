"use client";
import {BiSearch} from "react-icons/bi";
import { useEffect, useRef } from "react";
import {
  Box,
  Button,
  Center,
  Flex,
  Text,
  FormControl,
  FormErrorMessage,
  Input,
  InputGroup,
  InputRightElement,
  useDisclosure,
  AlertDialog,
  AlertDialogOverlay,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogBody,
  AlertDialogFooter,
  Heading,
  Stack,
  VStack,
  useBoolean,
} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import Image from "next/image";
import Link from "next/link";
import { GetByCreatorAction } from "./get-by-creator-action";
import { useRouter } from "next/navigation";
import DataView from "./data-view";

type Props = {
  query?: string;
}

export default function InvitationPage(props: GetByCreatorAction & Props) {
  const deleteDisclosure = useDisclosure();
  const searchForm = useForm({
    defaultValues: {query: props.query},
  });
  const cancelRef: any = useRef();
  const deleteCandidate = useRef(0);
  const router = useRouter();
  const [isLoading, {on, off}] = useBoolean(false);

  const onSearch = ({query}: {query?: string}) => {
    on();
    if(query) {
      router.push(`/in/invitation?query=${query}`);
    } else {
      router.push("/in/invitation");
    }
  };

  useEffect(() => {
    off();
    searchForm.reset({query: props.query});
  }, [props.query]);

  function deleteConfirmation(id: number) {
    deleteCandidate.current = id;
    deleteDisclosure.onOpen();
  }

  // render actual screen
  return (
    <Box key={Math.random()}>
      {/* Delete Confirmation Dialog */}
      <AlertDialog
        onClose={deleteDisclosure.onClose}
        leastDestructiveRef={cancelRef}
        isOpen={deleteDisclosure.isOpen}>
        <AlertDialogOverlay>
          <AlertDialogContent>
            <AlertDialogHeader>
              Buang Undangan
            </AlertDialogHeader>
            <AlertDialogBody>
              Undangan akan dibuang ke tempat sampah dan akan dihapus permanen setelah 7 hari berada di tempat sampah. Anda dapat memulihkan undangan sebelum dihapus permanen oleh sistem.
            </AlertDialogBody>
            <AlertDialogFooter gap="5px">
              <Button onClick={deleteDisclosure.onClose}>
                Batal
              </Button>
              <Button colorScheme="red">
                Buang
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      <Heading mb="2rem">Undangan Anda</Heading>

      <form style={{flex: 1}} onSubmit={searchForm.handleSubmit(onSearch)}>
        <Flex gap="1rem">
          <Button isLoading={isLoading} type="submit" colorScheme="teal">
            Cari
          </Button>
          <FormControl>
            <InputGroup maxWidth="md">
              <InputRightElement>
                <BiSearch />
              </InputRightElement>
              <Input
                type="text"
                placeholder="Cari undangan"
                {...searchForm.register("query")} />
            </InputGroup>
            <FormErrorMessage>{searchForm.formState.errors.query?.message as string | undefined}</FormErrorMessage>
          </FormControl>
        </Flex>
      </form>

      {(props.data?.length === 0) &&
        <Center pt="1rem" height="100%" flex="1">
          <Stack
            gap="3rem"
            align="center"
            direction={["column", "column", "row"]}>
            <VStack fontSize="0.5rem" align="start">
              <Image
                alt="Image"
                width={300}
                height={300}
                src="/image/empty.png" />
              <Link href="https://www.freepik.com/free-vector/empty-concept-illustration_18840616.htm">Image by storyset on Freepik</Link>
            </VStack>
            <Flex textAlign="center" direction="column" align={["center", "center", "start"]}>
              <Text color="grey" fontWeight="bold">Kosong</Text>
              <Text color="grey">data tidak ditemukan</Text>
            </Flex>
          </Stack>
        </Center>}

        <Box key={Math.random()}>
          <DataView {...props} onDelete={deleteConfirmation} />
        </Box>
    </Box>
  );
}
