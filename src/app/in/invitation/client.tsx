"use client";
import { BiAddToQueue, BiSearch } from "react-icons/bi";
import { useEffect, useRef } from "react";
import {
  Box,
  Button,
  Flex,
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
  useBoolean,
} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import { GetByCreatorAction } from "./get-by-creator-action";
import { useRouter } from "next/navigation";
import DataView from "./data-view";
import {EmptyData} from "@/components/empty-data";
import {FloatingActionButton} from "@/components/floating-action-button";
import Link from "next/link";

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
      router.replace(`/in/invitation?query=${query}`);
    } else {
      router.replace("/in/invitation");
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

      <FloatingActionButton>
        <Link href="/katalog">
          <Button colorScheme="blue" leftIcon={<BiAddToQueue />}>Buat Undangan</Button>
        </Link>
      </FloatingActionButton>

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

      {(props.data?.length === 0) && <EmptyData />}

        <Box key={Math.random()}>
          <DataView {...props} onDelete={deleteConfirmation} />
        </Box>
    </Box>
  );
}
