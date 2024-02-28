"use client";

import {BiSearch} from "react-icons/bi";
import {InvitationCard} from "@/components/invitation-card";
import {useEffect, useRef} from "react";
import {FullScreenMessage} from "@/components/full-screen-message";
import {Box, Button, Center, Flex, Text, FormControl, FormErrorMessage, HStack, Input, InputGroup, InputRightElement, Modal, ModalContent, ModalOverlay, useDisclosure, AlertDialog, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogBody, AlertDialogFooter, Heading, Breadcrumb, BreadcrumbItem} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import useGetData from "./use-get-data";

export default function InvitationPage() {
  const deleteDisclosure = useDisclosure();
  const searchForm = useForm();
  const cancelRef: any = useRef();
  const deleteCandidate = useRef(0);
  const {invitations, getData, response, done, searchData} = useGetData();
  const loader = useDisclosure({
    defaultIsOpen: true,
  });

  useEffect(() => {
    if (response.state === "loading") {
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
      searchData(query);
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
    <Box marginTop={["52px", "52px", "0px"]} height="100%">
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
      
      <Flex gap="16px">
        <form style={{flex: 1}} onSubmit={searchForm.handleSubmit(search)}>
          <HStack>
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

            <Button type="submit" colorScheme="teal">
              Cari
            </Button>
          </HStack>
        </form>
      </Flex>

      {(invitations.length === 0) && (response.state != "loading") &&
        <Center height="100%" flex="1">
          <FullScreenMessage messageType="warning">Data tidak ditemukan</FullScreenMessage>
        </Center>}

      <Flex gap="5px" direction="column" paddingBottom="100px">
        {invitations.map(function(value: any, index) {
          return <InvitationCard key={value.url} {...value} index={index + 1} onDelete={deleteConfirmation} />;
        })}

        <Flex paddingY="40px" width="100%" justify="center">

          {!done.current && (response.state != "loading") && <Button
            colorScheme="blue"
            onClick={getData}>
            Tampilkan Lagi
          </Button>}
        </Flex>
      </Flex>
    </Box>
  );
}
