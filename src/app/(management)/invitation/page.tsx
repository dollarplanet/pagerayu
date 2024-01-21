"use client";

import {BiCheck, BiSearch, BiSolidAddToQueue} from "react-icons/bi";
import {InvitationCard} from "@/components/invitation-card";
import {useEffect, useRef, useState} from "react";
import {getInvitationByCreator, searchInvitationByCreator} from "@/repositories/client/invitation-repository";
import {useUser} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import {FullScreenMessage} from "@/components/full-screen-message";
import {Box, Button, Center, Divider, Flex, Text, FormControl, FormErrorMessage, FormHelperText, FormLabel, HStack, Input, InputGroup, InputLeftAddon, InputRightElement, Modal, ModalBody, ModalCloseButton, ModalContent, ModalFooter, ModalHeader, ModalOverlay, Select, VStack, useDisclosure, useToast, AlertDialog, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogBody, AlertDialogFooter} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import {notEmpty, validName, validUrl} from "@/helpers/validators";
import {getTheme} from "@/repositories/client/theme-repository";
import {supclient} from "@/helpers/supabase-client";
import {FloatingActionButton} from "@/components/floating-action-button";

export default function InvitationPage() {
  const createDisclosure = useDisclosure();
  const deleteDisclosure = useDisclosure();
  const [invitations, setInvitations] = useState<Awaited<ReturnType<typeof getInvitationByCreator>>["data"] | null | undefined>(undefined);
  const start = useRef(0);
  const user = useUser();
  const searchForm = useForm();
  const createForm = useForm();
  const toast = useToast();
  const [themes, setThemes] = useState<Awaited<ReturnType<typeof getTheme>>>([]);
  const cancelRef: any = useRef();
  const deleteCandidate = useRef(0);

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
        setInvitations([]);
      } else {
        setInvitations(res.data);
      }
    }
  }

  async function onCreatePrompt() {
    createForm.reset();
    setThemes([]);
    toast.closeAll();
    const loader = toast({
      description: "Mendapatkan tema",
      status: "loading",
    });

    try {
      const res = await getTheme();
      setThemes(res);
      createDisclosure.onOpen();
    } catch {
      toast({
        description: "Gagal mendapatkan tema",
        status: "error",
      });
    } finally {
      toast.close(loader);
    }
  }

  async function onCreate(data: any) {
    toast.closeAll();
    const loader = toast({
      description: "Membuat undangan",
      status: "loading",
    });

    try {
      const session = await supclient.auth.getSession();
      const res = await fetch(
        "/api/invitation",
        {
          method: "POST",
          body: JSON.stringify(data),
          cache: "no-store",
          headers: {
            "Authorization": "Bearer " + session.data.session?.access_token ?? "",
          },
        },
      );

      if(res.status !== 200) {
        throw new Error(await res.text());
      }

      createDisclosure.onClose();
      getData();
      toast({
        description: "Berhasil membuat undangan",
        status: "success",
      });
    } catch(err: any) {
      toast({
        description: err.message ?? "Gagal membuat undangan",
        status: "error",
      });
    } finally {
      toast.close(loader);
    }
  }

  function deleteConfirmation(id: number) {
    deleteCandidate.current = id;
    deleteDisclosure.onOpen();
  }

  async function onDelete() {
    deleteDisclosure.onClose();
    toast.closeAll();
    const loader = toast({
      description: "Membuang undangan",
      status: "loading",
    });

    try {
      const session = await supclient.auth.getSession();
      const res = await fetch(
        "/api/invitation",
        {
          method: "DELETE",
          body: JSON.stringify({
            id: deleteCandidate.current,
          }),
          cache: "no-store",
          headers: {
            "Authorization": "Bearer " + session.data.session?.access_token ?? "",
          },
        },
      );

      if(res.status !== 200) {
        throw new Error(await res.text());
      }

      createDisclosure.onClose();
      getData();
      toast({
        description: "Berhasil membuang undangan",
        status: "success",
      });
    } catch(err: any) {
      toast({
        description: err.message ?? "Gagal membuang undangan",
        status: "error",
      });
    } finally {
      toast.close(loader);
    }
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
      <FloatingActionButton>
        <Button
          colorScheme="blue"
          size="lg"
          leftIcon={<BiSolidAddToQueue size="1.5rem" />}
          onClick={onCreatePrompt}>
          Buat
        </Button>
      </FloatingActionButton>

      {/* Create invitation modal */}
      <Modal
        onClose={createDisclosure.onClose}
        closeOnOverlayClick={false}
        isOpen={createDisclosure.isOpen}>
        <ModalOverlay />
        <ModalContent>
          <ModalHeader>Buat Undangan</ModalHeader>
          <ModalCloseButton />
          <ModalBody>
            <Text marginBottom="16px" fontSize="0.8rem">Data di bawah ini tidak bisa diubah setelah dibuat. Harap awali nama dengan huruf besar.</Text>
            <form id="createForm" onSubmit={createForm.handleSubmit(onCreate)}>
              <VStack gap="12px">
                <FormControl isInvalid={createForm.formState.errors?.man?.message !== undefined}>
                  <FormLabel>Mempelai Pria</FormLabel>
                  <Input
                    type="text"
                    {...createForm.register("man", {
                      validate: {
                        empty: notEmpty,
                        valid: validName,
                      }
                    })} />
                  <FormErrorMessage>{createForm.formState.errors?.man?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={createForm.formState.errors?.woman?.message !== undefined}>
                  <FormLabel>Mempelai Wanita</FormLabel>
                  <Input
                    type="text"
                    {...createForm.register("woman", {
                      validate: {
                        empty: notEmpty,
                        valid: validName,
                      }
                    })} />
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
                      {...createForm.register("url", {
                        validate: {
                          empty: notEmpty,
                          valid: validUrl,
                        }
                      })} />
                  </InputGroup>
                  <FormErrorMessage>{createForm.formState.errors?.url?.message as any}</FormErrorMessage>
                  <FormHelperText>Huruf besar dan kecil dianggap sama. Hanya boleh huruf, angka, dan dash (-), contoh putri, erwin123, budi-sinta, dll.</FormHelperText>
                </FormControl>
                <FormControl isInvalid={createForm.formState.errors?.theme?.message !== undefined}>
                  <FormLabel>Tema ({themes.length})</FormLabel>
                  <Select {...createForm.register("theme", {validate: notEmpty, valueAsNumber: true})}>
                    {themes.map((val) => {
                      return <option value={val.id}>{val.name}</option>;
                    })}
                  </Select>
                  <FormErrorMessage>{createForm.formState.errors?.theme?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>

            </form>
          </ModalBody>
          <ModalFooter>
            <HStack>
              <Button onClick={createDisclosure.onClose}>
                Batal
              </Button>
              <Button
                rightIcon={<BiCheck />}
                type="submit"
                colorScheme="blue"
                form="createForm">
                Selesai
              </Button>
            </HStack>
          </ModalFooter>
        </ModalContent>
      </Modal>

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
              <Button colorScheme="red" onClick={onDelete}>
                Buang
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      {/* Content Body */}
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
          return <InvitationCard key={value.url} {...value} onDelete={deleteConfirmation} />;
        })}
      </Flex>
    </Box>
  );
}
