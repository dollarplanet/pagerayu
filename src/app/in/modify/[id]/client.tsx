"use client";

import {FloatingActionButton} from "@/components/floating-action-button";
import {Accordion, AccordionIcon, AccordionItem, Text, FormControl, FormLabel, Input, FormErrorMessage, Box, Button, InputGroup, InputLeftAddon, InputLeftElement, Divider, Card, Heading, CardHeader, CardBody, Flex, Select, Modal, ModalOverlay, ModalContent, useDisclosure, AlertDialog, AlertDialogOverlay, AlertDialogContent, AlertDialogHeader, AlertDialogBody, AlertDialogFooter, VStack, SimpleGrid, Circle, Breadcrumb, BreadcrumbItem} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import {BiChevronsDown, BiMusic, BiSave, BiSolidTrash, BiVideo} from "react-icons/bi";
import {ModifyAccordionButton, ModifyAccordionPanel} from "@/app/in/modify/[id]/modify-accordions";
import {AutoTextarea} from "@/components/auto-textarea";
import Image from "next/image";
import useDetail from "./use-detail";
import useGift from "./use-gift";
import useStory from "./use-story";
import usePayment from "./use-payment";
import {useEffect, useRef, useState} from "react";
import {FullScreenMessage} from "@/components/full-screen-message";
import {zodResolver} from "@hookform/resolvers/zod";
import {zodAddStoryForm} from "@/zods/zod-add-story";
import {z} from "zod";
import {zodAddPaymentForm} from "@/zods/zod-add-payment";
import {zodDetailForm} from "@/zods/zod-invitation-detail";
import Dropzone from "react-dropzone";
import {motion} from "framer-motion";
import {allowedContentTypes} from "@/helpers/validators";
import useGallery from "./use-gallery";
import {api} from "@/helpers/api";
import {toViewFormat} from "@/helpers/date-formatter";

type Props = {
  params: any,
};

export default function ModifyPage({params}: Props) {
  const {payment, setPayment} = usePayment();
  const detailForm = useForm<z.infer<typeof zodDetailForm>>({
    resolver: zodResolver(zodDetailForm),
  });
  const storyForm = useForm<z.infer<typeof zodAddStoryForm>>({
    resolver: zodResolver(zodAddStoryForm),
  });
  const giftForm = useForm<z.infer<typeof zodAddPaymentForm>>({
    resolver: zodResolver(zodAddPaymentForm),
  });
  const loader = useDisclosure({
    defaultIsOpen: true,
  });

  const storyDeleteDialog = useDisclosure();
  const storyDeleteDialogCancelRef = useRef();
  const storyDeleteValueRef = useRef("0");

  const giftDeleteDialog = useDisclosure();
  const giftDeleteDialogCancelRef = useRef();
  const giftDeleteValueRef = useRef("0");

  const galleryDeleteDialog = useDisclosure();
  const galleryDeleteDialogCancelRef = useRef();
  const galleryDeleteValueRef = useRef("0");

  const [saveButton, setSaveButton] = useState(false);
  const {detail, updateDetail, setDetail} = useDetail(params.id);
  const {gift, addGift, deleteGift, setGift} = useGift(params.id, () => {
    giftForm.resetField("payment_id");
    giftForm.resetField("account_name");
    giftForm.resetField("account_number");
  });
  const {story, addStory, deleteStory, setStory} = useStory(params.id, () => {
    storyForm.resetField("description");
    storyForm.resetField("title");
  });
  const {selectedFiles, onDrop, uploadImage, onCancel, gallery, galleryLoad, deleteGallery, setGallery} = useGallery(params.id);
  const [remain, setRemain] = useState(12 - (gallery.data?.blobs.length ?? 0) - selectedFiles.length);

  useEffect(() => {
    detailForm.reset(detail.data);
    detailForm.resetField("ladies_first", {
      defaultValue: (detail.data?.ladies_first ? "true" : "false") as any,
    });
  }, [detail]);

  useEffect(() => {
    if((detail.state === "loading") || (gift.state === "loading") || (story.state === "loading") || (gallery.state === "loading")) {
      loader.onOpen();
    } else {
      loader.onClose();
    }
  }, [detail, gift, story, gallery]);

  useEffect(() => {
    setSaveButton((detailForm.formState.isDirty && detailForm.formState.isValid));
  }, [detailForm.formState]);

  async function editFormSubmit(data: any) {
    const dirty: any = {};
    const dirties = Object.keys(data).filter((key) => detailForm.getFieldState(key as any).isDirty);
    for(const key of dirties) {
      dirty[key] = data[key];
    }

    updateDetail({
      inv_id: parseInt(params.id),
      ...dirty,
    });
  }

  useEffect(() => {
    setRemain(12 - (gallery.data?.blobs.length ?? 0) - selectedFiles.length);
  }, [selectedFiles, gallery]);

  async function getInitialData() {
    try {
      setDetail({
        state: "loading",
      });
      setGift({
        state: "loading",
      });
      setStory({
        state: "loading",
      });
      setPayment({
        state: "loading",
      });
      setGallery({
        state: "loading",
      });
      const res = await api.get(`/api/invitation/getter/modify-initial?id=${params.id}`).json<any>();
      res.data.detail.reception_at = toViewFormat(res.data.detail.reception_at);
      res.data.detail.contract_at = toViewFormat(res.data.detail.contract_at);
      setDetail({
        state: "success",
        data: res.data.detail,
      });
      setGift({
        state: "success",
        data: res.data.gift,
      });
      setStory({
        state: "success",
        data: res.data.story,
      });
      setPayment({
        state: "success",
        data: res.data.payment,
      });
      setGallery({
        state: "success",
        data: res.data.gallery,
      });
    } catch(err: any) {
      setDetail({
        state: "fail",
        message: err.message,
      });
      setGift({
        state: "fail",
        message: err.message,
      });
      setStory({
        state: "fail",
        message: err.message,
      });
      setPayment({
        state: "fail",
        message: err.message,
      });
      setGallery({
        state: "fail",
        message: err.message,
      });
    }
  }

  useEffect(() => {
    getInitialData();
  }, []);

  function storyFormSubmit(data: z.infer<typeof zodAddStoryForm>) {
    addStory({
      inv_id: parseInt(params.id),
      ...data
    });
  }

  async function giftFormSubmit(data: any) {
    addGift({
      inv_id: parseInt(params.id),
      ...data,
    });
  }

  function storyOnDelete() {
    storyDeleteDialog.onClose();
    deleteStory(storyDeleteValueRef.current, params.id);
  }

  function storyButtonDelete(id: bigint) {
    storyDeleteValueRef.current = id.toString();
    storyDeleteDialog.onOpen();
  }

  function giftOnDelete() {
    giftDeleteDialog.onClose();
    deleteGift(giftDeleteValueRef.current, params.id);
  }

  function giftButtonDelete(id: bigint) {
    giftDeleteValueRef.current = id.toString();
    giftDeleteDialog.onOpen();
  }

  function galleryOnDelete() {
    galleryDeleteDialog.onClose();
    deleteGallery(galleryDeleteValueRef.current);
  }

  function galleryButtonDelete(id: string) {
    galleryDeleteValueRef.current = id.toString();
    galleryDeleteDialog.onOpen();
  }

  return (
    <Box paddingBottom="64px" marginTop={["64px", "64px", "0px"]}>
      {/* Loading dialog */}
      <Modal isOpen={loader.isOpen} onClose={() => {}}>
        <ModalOverlay />
        <ModalContent background="transparent" shadow="none">
          <FullScreenMessage messageType="loading">Mohon tunggu ...</FullScreenMessage>
        </ModalContent>
      </Modal>

      {/* Gallery Loading dialog */}
      <Modal isOpen={galleryLoad.state === "loading"} onClose={() => {}}>
        <ModalOverlay />
        <ModalContent background="transparent" shadow="none">
          <FullScreenMessage messageType="loading">Mengupload {galleryLoad.data}</FullScreenMessage>
        </ModalContent>
      </Modal>

      {/* Story delete confirmation dialog */}
      <AlertDialog
        isOpen={storyDeleteDialog.isOpen}
        leastDestructiveRef={storyDeleteDialogCancelRef as any}
        onClose={storyDeleteDialog.onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent margin="1rem">
            <AlertDialogHeader fontSize='lg' fontWeight='bold'>
              Hapus Story
            </AlertDialogHeader>

            <AlertDialogBody>
              Apakah anda yakin? Perubahan ini tidak dapat dibatalkan.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={storyDeleteDialogCancelRef as any} onClick={storyDeleteDialog.onClose}>
                Batal
              </Button>
              <Button colorScheme='red' onClick={storyOnDelete} ml={3}>
                Hapus
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      {/* Gift delete confirmation dialog */}
      <AlertDialog
        isOpen={giftDeleteDialog.isOpen}
        leastDestructiveRef={giftDeleteDialogCancelRef as any}
        onClose={giftDeleteDialog.onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent margin="1rem">
            <AlertDialogHeader fontSize='lg' fontWeight='bold'>
              Hapus Rekening
            </AlertDialogHeader>

            <AlertDialogBody>
              Apakah anda yakin? Perubahan ini tidak dapat dibatalkan.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={giftDeleteDialogCancelRef as any} onClick={giftDeleteDialog.onClose}>
                Batal
              </Button>
              <Button colorScheme='red' onClick={giftOnDelete} ml={3}>
                Hapus
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      {/* Gallery delete confirmation dialog */}
      <AlertDialog
        isOpen={galleryDeleteDialog.isOpen}
        leastDestructiveRef={galleryDeleteDialogCancelRef as any}
        onClose={galleryDeleteDialog.onClose}
      >
        <AlertDialogOverlay>
          <AlertDialogContent margin="1rem">
            <AlertDialogHeader fontSize='lg' fontWeight='bold'>
              Hapus Foto
            </AlertDialogHeader>

            <AlertDialogBody>
              Apakah anda yakin? Perubahan ini tidak dapat dibatalkan.
            </AlertDialogBody>

            <AlertDialogFooter>
              <Button ref={galleryDeleteDialogCancelRef as any} onClick={galleryDeleteDialog.onClose}>
                Batal
              </Button>
              <Button colorScheme='red' onClick={galleryOnDelete} ml={3}>
                Hapus
              </Button>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialogOverlay>
      </AlertDialog>

      {saveButton && <FloatingActionButton>
        <Button
          colorScheme="blue"
          size="lg"
          type="submit"
          form="editForm"
          leftIcon={<BiSave size="1.5rem" />}>
          Simpan
        </Button>
      </FloatingActionButton>}

      <Box>
        <Breadcrumb>
          <BreadcrumbItem>
            <Text>dashboard</Text>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <Text>undangan</Text>
          </BreadcrumbItem>
          <BreadcrumbItem>
            <Text>edit</Text>
          </BreadcrumbItem>
        </Breadcrumb>
        <Heading>Edit undangan</Heading>
        <Text>pagerayu.com/from/<span style={{fontWeight: "bold", color: "blue", fontSize: "1.2rem"}}>{detail.data?.invitation.url}</span></Text>
        <Text fontSize="0.8rem" fontWeight="bold">{detail.data?.invitation.man} & {detail.data?.invitation.woman}</Text>

        <Text my="1rem">
          Edit undangan anda, jangan lupa untuk klik tombol simpan karena fitur simpan otomatis belum tersedia.
        </Text>
      </Box>

      <Accordion marginTop="24px">
        <form id="editForm" onSubmit={detailForm.handleSubmit(editFormSubmit)}>
          <AccordionItem>
            <ModifyAccordionButton>
              <Heading size="md" flex="1" textAlign="left">
                Mempelai Pria
              </Heading>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={detailForm.formState.errors.man_nickname?.message !== undefined}>
                  <FormLabel>Panggilan Pria</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("man_nickname")} />
                  <FormErrorMessage>{detailForm.formState.errors.man_nickname?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.man_father?.message !== undefined}>
                  <FormLabel>Ayah Pria</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("man_father")} />
                  <FormErrorMessage>{detailForm.formState.errors.man_father?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.man_mother?.message !== undefined}>
                  <FormLabel>Ibu Pria</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("man_mother")} />
                  <FormErrorMessage>{detailForm.formState.errors.man_mother?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Heading size="md" flex="1" textAlign="left">
                Mempelai Wanita
              </Heading>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={detailForm.formState.errors.woman_nickname?.message !== undefined}>
                  <FormLabel>Panggilan Wanita</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("woman_nickname")} />
                  <FormErrorMessage>{detailForm.formState.errors.woman_nickname?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.woman_father?.message !== undefined}>
                  <FormLabel>Ayah Wanita</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("woman_father")} />
                  <FormErrorMessage>{detailForm.formState.errors.woman_father?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.woman_mother?.message !== undefined}>
                  <FormLabel>Ibu Wanita</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("woman_mother")} />
                  <FormErrorMessage>{detailForm.formState.errors.woman_mother?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Heading size="md" flex="1" textAlign="left">
                Informasi Pernikahan
              </Heading>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={detailForm.formState.errors.reception_address?.message !== undefined}>
                  <FormLabel>Alamat Resepsi</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("reception_address")} />
                  <FormErrorMessage>{detailForm.formState.errors.reception_address?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.contract_address?.message !== undefined}>
                  <FormLabel>Alamat Akad</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("contract_address")} />
                  <FormErrorMessage>{detailForm.formState.errors.contract_address?.message as any}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={detailForm.formState.errors.reception_latitude?.message !== undefined}>
                  <FormLabel>GPS Resepsi</FormLabel>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Latitude
                    </InputLeftAddon>
                    <Input
                      {...detailForm.register("reception_latitude", {
                        valueAsNumber: true,
                        pattern: /^(0|[1-9]\d*)(\.\d+)?$/ as any,
                      })} />
                  </InputGroup>
                  <FormErrorMessage>{detailForm.formState.errors.reception_latitude?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.reception_longitude?.message !== undefined}>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Longitude
                    </InputLeftAddon>
                    <Input
                      {...detailForm.register("reception_longitude", {
                        valueAsNumber: true,
                        pattern: /^(0|[1-9]\d*)(\.\d+)?$/ as any,
                      })} />
                  </InputGroup>
                  <FormErrorMessage>{detailForm.formState.errors.reception_longitude?.message as any}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={detailForm.formState.errors.contract_latitude?.message !== undefined}>
                  <FormLabel>GPS Akad</FormLabel>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Latitude
                    </InputLeftAddon>
                    <Input
                      {...detailForm.register("contract_latitude", {
                        valueAsNumber: true,
                        pattern: /^(0|[1-9]\d*)(\.\d+)?$/ as any,
                      })} />
                  </InputGroup>
                  <FormErrorMessage>{detailForm.formState.errors.contract_latitude?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.contract_longitude?.message !== undefined}>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Longitude
                    </InputLeftAddon>
                    <Input
                      {...detailForm.register("contract_longitude", {
                        valueAsNumber: true,
                        pattern: /^(0|[1-9]\d*)(\.\d+)?$/ as any,
                      })} />
                  </InputGroup>
                  <FormErrorMessage>{detailForm.formState.errors.contract_longitude?.message as any}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={detailForm.formState.errors.reception_at?.message !== undefined}>
                  <FormLabel>Tanggal Resepsi</FormLabel>
                  <Input
                    type="datetime-local"
                    step="any"
                    {...detailForm.register("reception_at")} />
                  <FormErrorMessage>{detailForm.formState.errors.reception_at?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.contract_at?.message !== undefined}>
                  <FormLabel>Tanggal Akad</FormLabel>
                  <Input
                    type="datetime-local"
                    step="any"
                    {...detailForm.register("contract_at")} />
                  <FormErrorMessage>{detailForm.formState.errors.contract_at?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Heading size="md" flex="1" textAlign="left">
                Kalimat Undangan
              </Heading>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={detailForm.formState.errors.contract_title?.message !== undefined}>
                  <FormLabel>Judul Akad</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("contract_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.contract_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.reception_title?.message !== undefined}>
                  <FormLabel>Judul Resepsi</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("reception_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.reception_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.envelope_title?.message !== undefined}>
                  <FormLabel>Judul Amplop</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("envelope_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.envelope_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.upper_title?.message !== undefined}>
                  <FormLabel>Judul Atas</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("upper_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.upper_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.gift_title?.message !== undefined}>
                  <FormLabel>Judul Hadiah</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("gift_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.gift_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.greeting_title?.message !== undefined}>
                  <FormLabel>Judul Ucapan</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("greeting_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.greeting_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.story_title?.message !== undefined}>
                  <FormLabel>Judul Story</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("story_title")} />
                  <FormErrorMessage>{detailForm.formState.errors.story_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.opening_sentence?.message !== undefined}>
                  <FormLabel>Kalimat Pembuka</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("opening_sentence")} />
                  <FormErrorMessage>{detailForm.formState.errors.opening_sentence?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.quote?.message !== undefined}>
                  <FormLabel>Quote</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("quote")} />
                  <FormErrorMessage>{detailForm.formState.errors.quote?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.gift_sentence?.message !== undefined}>
                  <FormLabel>Kalimat Hadiah</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("gift_sentence")} />
                  <FormErrorMessage>{detailForm.formState.errors.gift_sentence?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.greeting_warning?.message !== undefined}>
                  <FormLabel>Peringatan Kartu Ucapan</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("greeting_warning")} />
                  <FormErrorMessage>{detailForm.formState.errors.greeting_warning?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.closing_sentence?.message !== undefined}>
                  <FormLabel>Kalimat Penutup</FormLabel>
                  <Input
                    type="text"
                    {...detailForm.register("closing_sentence")} />
                  <FormErrorMessage>{detailForm.formState.errors.closing_sentence?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Heading size="md" flex="1" textAlign="left">
                Pengaturan
              </Heading>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl>
                  <FormLabel>Urutan</FormLabel>
                  <Select {...detailForm.register("ladies_first", {
                    setValueAs: (val) => {
                      return val == "true" ? true : false;
                    }
                  })}>
                    <option key="true" value="true">Wanita lebih dulu</option>
                    <option key="false" value="false">Pria lebih dulu</option>
                  </Select>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.video?.message !== undefined}>
                  <FormLabel>Link Video Youtube</FormLabel>
                  <InputGroup>
                    <InputLeftElement>
                      <BiVideo />
                    </InputLeftElement>
                    <Input
                      type="text"
                      {...detailForm.register("video")} />
                  </InputGroup>
                  <FormErrorMessage>{detailForm.formState.errors.video?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={detailForm.formState.errors.music?.message !== undefined}>
                  <FormLabel>Link Musik Youtube</FormLabel>
                  <InputGroup>
                    <InputLeftElement>
                      <BiMusic />
                    </InputLeftElement>
                    <Input
                      type="text"
                      {...detailForm.register("music")} />
                  </InputGroup>
                  <FormErrorMessage>{detailForm.formState.errors.music?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>
        </form>

        <AccordionItem>
          <ModifyAccordionButton>
            <Heading size="md" flex="1" textAlign="left">
              Story
            </Heading>
            <AccordionIcon />
          </ModifyAccordionButton>
          <ModifyAccordionPanel>
            <VStack gap="10px" marginBottom="20px">
              {story.data?.map((value) => {
                return (
                  <Card width="100%" key={value.id.toString()}>
                    <CardHeader>
                      <Heading size="sm">{value.title}</Heading>
                    </CardHeader>
                    <CardBody>
                      <VStack align="start">
                        <Text textAlign="start">{value.description}</Text>
                        <Divider />
                        <Button onClick={() => storyButtonDelete(value.id)} alignSelf="end" colorScheme='red'>
                          Hapus
                        </Button>
                      </VStack>
                    </CardBody>
                  </Card>
                );
              })}
            </VStack>
            <form id="storyForm" onSubmit={storyForm.handleSubmit(storyFormSubmit)}>
              <VStack gap="10px">
                <Divider />
                <Heading alignSelf="flex-start">Tambah Story</Heading>
                <FormControl isInvalid={storyForm.formState.errors.title?.message !== undefined}>
                  <FormLabel>Judul</FormLabel>
                  <InputGroup>
                    <Input
                      type="text"
                      {...storyForm.register("title")} />
                  </InputGroup>
                  <FormErrorMessage>{storyForm.formState.errors.title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={storyForm.formState.errors.description?.message !== undefined}>
                  <FormLabel>Keterangan</FormLabel>
                  <InputGroup>
                    <AutoTextarea form={storyForm as any} reg="description" />
                  </InputGroup>
                  <FormErrorMessage>{storyForm.formState.errors.description?.message as any}</FormErrorMessage>
                </FormControl>
                <Button alignSelf="flex-start" type="submit" form="storyForm" colorScheme="pink">
                  Tambah
                </Button>
              </VStack>
            </form>
          </ModifyAccordionPanel>
        </AccordionItem>

        <AccordionItem>
          <ModifyAccordionButton>
            <Heading size="md" flex="1" textAlign="left">
              Rekening Hadiah
            </Heading>
            <AccordionIcon />
          </ModifyAccordionButton>
          <ModifyAccordionPanel>
            <VStack gap="10px" marginBottom="20px">
              {gift.data?.map((value) => {
                return (
                  <Card key={value.id.toString()} width="100%">
                    <CardBody>
                      <VStack>
                        <Flex gap="5px" align="center" width="100%">
                          <Box padding="5px" width="100px">
                            <Image
                              alt="Payment logo"
                              height={200}
                              width={200}
                              src={value.payment?.logo ?? ""} />
                          </Box>
                          <Box flex="1">
                            <Text fontSize="0.8rem">{value.payment?.name}</Text>
                            <Heading size="md">{value.account_number}</Heading>
                            <Text>{value.account_name}</Text>
                          </Box>
                        </Flex>
                        <Divider />
                        <Button onClick={() => giftButtonDelete(value.id)} alignSelf="end" colorScheme='red' type="button">
                          Hapus
                        </Button>
                      </VStack>
                    </CardBody>
                  </Card>
                );
              })}
            </VStack>
            <form id="giftForm" onSubmit={giftForm.handleSubmit(giftFormSubmit)}>
              <VStack gap="10px">
                <Divider />
                <Heading alignSelf="flex-start">Tambah Rekening</Heading>
                <FormControl isInvalid={giftForm.formState.errors?.payment_id?.message !== undefined}>
                  <FormLabel>Provider</FormLabel>
                  <Select placeholder="Pilih Bank/E-Wallet" {...giftForm.register("payment_id", {valueAsNumber: true})}>
                    {payment.data?.map((val) => {
                      return <option key={val.id} value={val.id}>{val.name}</option>;
                    })}
                  </Select>
                  <FormErrorMessage>{giftForm.formState.errors?.payment_id?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={giftForm.formState.errors.account_number?.message !== undefined}>
                  <FormLabel>Nomor Rekening/E-Wallet</FormLabel>
                  <Input
                    type="text"
                    {...giftForm.register("account_number")} />
                  <FormErrorMessage>{giftForm.formState.errors.account_number?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={giftForm.formState.errors.account_name?.message !== undefined}>
                  <FormLabel>Pemilik Rekening</FormLabel>
                  <InputGroup>
                    <Input
                      type="text"
                      {...giftForm.register("account_name")} />
                  </InputGroup>
                  <FormErrorMessage>{giftForm.formState.errors.account_name?.message as any}</FormErrorMessage>
                </FormControl>
                <Button alignSelf="flex-start" type="submit" form="giftForm" colorScheme="green">
                  Tambah
                </Button>
              </VStack>
            </form>
          </ModifyAccordionPanel>
        </AccordionItem>

        <AccordionItem>
          <ModifyAccordionButton>
            <Heading size="md" flex="1" textAlign="left">
              Galeri Foto
            </Heading>
            <AccordionIcon />
          </ModifyAccordionButton>
          <ModifyAccordionPanel>
            <SimpleGrid pt="1rem" columns={[3, 4]} gap="1rem">
              {gallery.data?.blobs.map((val) => {
                return (
                  <Box key={val.url} w="100%" pos="relative">
                    <Circle onClick={() => galleryButtonDelete(val.url)} cursor="pointer" top="-0.5rem" right="-0.5rem" size="2rem" position="absolute" background="red.500" zIndex={100}>
                      <BiSolidTrash color="white" />
                    </Circle>
                    <Image style={{
                      objectFit: "contain"
                    }} alt="image" width={200} height={200} src={val.url} />
                  </Box>
                );
              })}
            </SimpleGrid>

            {(remain > 0) && (gallery.state != "loading") && <Dropzone maxSize={5000000} onDrop={onDrop}>
              {({getRootProps, getInputProps}) => {
                return (
                  <Card {...getRootProps()} padding="1rem">
                    <CardBody>
                      <VStack gap="1rem">
                        <input {...getInputProps()} accept={allowedContentTypes.join(", ")} />
                        <motion.div
                          animate={{
                            y: [0, 15, 0],
                          }}
                          transition={{
                            duration: 1,
                            repeat: Infinity,
                            opacity: {
                              duration: 0.5,
                              repeat: Infinity
                            }
                          }}>
                          <BiChevronsDown size="2rem" />
                        </motion.div>
                        <Text textAlign="center">Taruh foto disini atau klik untuk memilih dari galeri. Tersisa {remain} foto dengan ukuran tidak lebih dari 5MB per foto.</Text>
                      </VStack>
                    </CardBody>
                  </Card>
                );
              }}
            </Dropzone>}

            <VStack justify="stretch" align="start" marginY="2rem">
              {selectedFiles.map((val) => {
                return (
                  <Card width="100%">
                    <CardBody>
                      <Flex>
                        <Text flex="1" key={val.name + val.size}>{val.name}</Text>
                        <Button onClick={() => onCancel(val)} colorScheme="red" variant="outline">
                          Batal
                        </Button>
                      </Flex>
                    </CardBody>
                  </Card>
                );
              })}
            </VStack>

            {(selectedFiles.length > 0) && <Button onClick={uploadImage} colorScheme="blue">
              Upload
            </Button>}
          </ModifyAccordionPanel>
        </AccordionItem>
      </Accordion>
    </Box>
  );
}