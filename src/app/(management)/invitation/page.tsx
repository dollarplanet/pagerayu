"use client";

import {BiSearch, BiSend, BiSolidAddToQueue} from "react-icons/bi";
import InvitationCard from "@/components/invitation-card";
import {useEffect, useRef, useState} from "react";
import {GetInvitationData, getInvitationByCreator, searchInvitationByCreator} from "@/repositories/client/invitation-repository";
import {useUser} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import FullScreenMessage from "@/components/full-screen-message";
import {Box, Button, Center, Divider, Flex, FormControl, FormErrorMessage, FormHelperText, FormLabel, HStack, Input, InputGroup, InputLeftAddon, InputRightElement, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select, VStack, useDisclosure} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import {notEmpty, validUrl} from "@/helpers/validators";

export default function InvitationPage() {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const [invitations, setInvitations] = useState<GetInvitationData[] | null | undefined>(undefined);
  const start = useRef(0);
  const user = useUser();
  const searchForm = useForm();
  const createForm = useForm();

  // get invitations on user state change
  useEffect(() => {
    getData();
  }, [user]);

  async function getData() {
    setInvitations(undefined);

    // return if user not exist yet
    if(!user || (user instanceof AuthError)) return;

    // get invitations
    const {data, error} = await getInvitationByCreator({
      creator: user.id,
      start: start.current,
      limit: 20,
    });

    if(error) {
      setInvitations(null);
    } else {
      setInvitations(data);
    }
  }

  async function searchData(data: any) {
    if(!user || (user instanceof AuthError)) return;

    setInvitations(undefined);

    // return if user not exist yet

    const query = (data.query ?? "").trim();

    if(!query || (query == "")) {
      getData();
    } else {
      // get invitations
      const res = await searchInvitationByCreator({
        creator: user.id,
        start: start.current,
        limit: 20,
        search: query,
      });

      if(res.error) {
        setInvitations(null);
      } else {
        setInvitations(res.data);
      }
    }
  }

  function onCreatePrompt() {
    createForm.reset();
    onOpen();
  }

  async function onCreate(data: any) {
    console.log(data);
  }

  // render status screen
  if(invitations === undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if(invitations === null) {
    return <FullScreenMessage messageType="warning">Terjadi kesalahan</FullScreenMessage>;
  }

  // render actual screen
  return (
    <Box marginTop={["52px", "52px", "0px"]} height="100%">
      <Modal
        onClose={onClose}
        isOpen={isOpen}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Buat Undangan</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <form id="createForm" onSubmit={createForm.handleSubmit(onCreate)}>
              <VStack gap="12px">
                <FormControl isInvalid={createForm.formState.errors?.man?.message !== undefined}>
                  <FormLabel>Mempelai Pria</FormLabel>
                  <Input
                    type="text"
                    {...createForm.register("man", {validate: notEmpty})} />
                  <FormErrorMessage>{createForm.formState.errors?.man?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={createForm.formState.errors?.woman?.message !== undefined}>
                  <FormLabel>Mempelai Wanita</FormLabel>
                  <Input
                    type="text"
                    {...createForm.register("woman", {validate: notEmpty})} />
                  <FormErrorMessage>{createForm.formState.errors?.woman?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={createForm.formState.errors?.url?.message !== undefined}>
                  <FormLabel>URL</FormLabel>
                  <InputGroup>
                    <InputLeftAddon>
                      pagerayu.com/from/
                    </InputLeftAddon>
                    <Input
                      type="text"
                      {...createForm.register("url", {validate: {
                        empty: notEmpty,
                        valid: validUrl,
                      }})} />
                  </InputGroup>
                  <FormErrorMessage>{createForm.formState.errors?.url?.message as any}</FormErrorMessage>
                  <FormHelperText>Huruf besar dan kecil dianggap sama. Hanya boleh huruf, angka, dan dash (-), contoh putri, erwin123, budi-sinta, dll.</FormHelperText>
                </FormControl>
                <FormControl isInvalid={createForm.formState.errors?.theme?.message !== undefined}>
                  <FormLabel>Tema</FormLabel>
                  <Select {...createForm.register("theme", {validate: notEmpty})}>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                    <option value="lux">Luxury</option>
                    <option value="edel">Edelwise</option>
                    <option value="rose">Rose</option>
                  </Select>
                  <FormErrorMessage>{createForm.formState.errors?.theme?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>

            </form>
          </ModalBody>
          <ModalFooter>
            <Button
              rightIcon={<BiSend />}
              type="submit"
              colorScheme="blue"
              form="createForm">
              Lanjutkan
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>

      <Flex gap="16px">
        <form style={{flex: 1}} onSubmit={searchForm.handleSubmit(searchData)}>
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

      <Divider marginTop="16px" marginBottom="16px" width="100%" />

      {(invitations.length === 0) &&
        <Center height="100%" flex="1">
          <FullScreenMessage messageType="warning">Data tidak ditemukan</FullScreenMessage>
        </Center>}

      <Flex gap="5px" direction="column">
        {invitations && invitations.map(function(value) {
          return <InvitationCard key={value.url} {...value} />;
        })}
      </Flex>


      <Button
        position="fixed"
        bottom={["16px", "16px", "28px"]}
        right={["16px", "16px", "28px"]}
        colorScheme="blue"
        leftIcon={<BiSolidAddToQueue />}
        onClick={onCreatePrompt}>
        Buat
      </Button>
    </Box>
  );
}
