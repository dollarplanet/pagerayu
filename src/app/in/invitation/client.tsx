"use client";

import {BiSearch} from "react-icons/bi";
import {InvitationCard} from "@/components/invitation-card";
import {useEffect, useRef} from "react";
import {FullScreenMessage} from "@/components/full-screen-message";
import {Box, Button, Center, Flex, Text, FormControl, FormErrorMessage, Input, InputGroup, InputRightElement, Modal, ModalContent, ModalOverlay, useDisclosure, AlertDialog, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogBody, AlertDialogFooter, Heading, Breadcrumb, BreadcrumbItem, Stack, VStack} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import useGetData from "./use-get-data";
import Image from "next/image";
import Link from "next/link";

export default function InvitationPage() {
  const deleteDisclosure = useDisclosure();
  const searchForm = useForm();
  const cancelRef: any = useRef();
  const deleteCandidate = useRef(0);
  const {invitations, getData, response, done} = useGetData();
  const loader = useDisclosure({
    defaultIsOpen: true,
  });

  useEffect(() => {
    if(response.state === "loading") {
      loader.onOpen();
    } else {
      loader.onClose();
    }
  }, [response]);

  async function search(data: any) {
    const query = (data.query ?? "").trim();

    if(!query || (query == "")) {
      getData();
    } else {
      getData(query);
    }
  }

  function deleteConfirmation(id: number) {
    deleteCandidate.current = id;
    deleteDisclosure.onOpen();
  }

  // render status screen
  if(response.state === "fail") {
    return <FullScreenMessage messageType="warning">Terjadi kesalahan</FullScreenMessage>;
  }

  // render actual screen
  return (
    <Box>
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

      {/* Loading dialog */}
      <Modal isOpen={loader.isOpen} onClose={() => {}}>
        <ModalOverlay />
        <ModalContent background="transparent" shadow="none">
          <FullScreenMessage messageType="loading">Mohon tunggu ...</FullScreenMessage>
        </ModalContent>
      </Modal>

      {/* Content Body */}
      <Breadcrumb>
        <BreadcrumbItem>
          <Text>dashboard</Text>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <Text>undangan</Text>
        </BreadcrumbItem>
      </Breadcrumb>
      <Heading mb="2rem">Undangan Anda</Heading>

      <form style={{flex: 1}} onSubmit={searchForm.handleSubmit(search)}>
        <Flex gap="1rem">
          <Button type="submit" colorScheme="teal">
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

      {(invitations.length === 0) && (response.state != "loading") &&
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

      <Flex mt="1rem" gap="5px" direction="column" paddingBottom="100px">
        {invitations.map(function(value: any, index) {
          return <InvitationCard key={value.url} {...value} index={index + 1} onDelete={deleteConfirmation} />;
        })}

        <Flex paddingY="40px" width="100%" justify="center">

          {!done.current && (response.state != "loading") && <Button
            colorScheme="blue"
            onClick={() => getData()}>
            Tampilkan Lagi
          </Button>}
        </Flex>
      </Flex>
    </Box>
  );
}
