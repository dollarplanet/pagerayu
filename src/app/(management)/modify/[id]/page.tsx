"use client";

import {FloatingActionButton} from "@/components/floating-action-button";
import {FullScreenMessage} from "@/components/full-screen-message";
import {notEmpty} from "@/helpers/validators";
import {getInvitationForUpdate} from "@/repositories/client/invitation-repository";
import {Accordion, AccordionIcon, AccordionItem, Text, FormControl, FormLabel, Input, FormErrorMessage, VStack, Box, Button, InputGroup, InputLeftAddon, InputLeftElement, Switch} from "@chakra-ui/react";
import {useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {BiMusic, BiSave, BiVideo} from "react-icons/bi";
import {ModifyAccordionButton, ModifyAccordionPanel} from "@/app/(management)/modify/[id]/modify-accordions";
import {toViewFormat} from "@/helpers/date-formatter";

type Props = {
  params: any,
};

export default function ModifyPage({params}: Props) {
  const [current, setCurrent] = useState<Awaited<ReturnType<typeof getInvitationForUpdate>>["data"] | undefined | null>(undefined);
  const editForm = useForm();

  useEffect(() => {
    getCurrent();
  }, []);

  async function getCurrent() {
    const {data, error} = await getInvitationForUpdate(Number(params.id));

    if(error) {
      setCurrent(null);
    } else {
      setCurrent(data);
    }
  }

  async function editFormSubmit(data: any) {
    console.log(data);
  }

  // render status screen
  if(current === undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if(current === null) {
    return <FullScreenMessage messageType="warning">Terjadi kesalahan</FullScreenMessage>;
  }

  return (
    <Box paddingBottom="64px" marginTop={["64px", "64px", "0px"]}>
      <FloatingActionButton>
        <Button
          colorScheme="blue"
          size="lg"
          type="submit"
          form="editForm"
          leftIcon={<BiSave size="1.5rem" />}>
          Simpan
        </Button>
      </FloatingActionButton>

      <Text fontSize="1.5rem">Edit undangan</Text>
      <Text>pagerayu.com/from/<span style={{fontWeight: "bold", color: "blue", fontSize: "1.2rem"}}>{current.invitation?.url}</span></Text>
      <Text fontSize="0.8rem" fontWeight="bold">{current.invitation?.man} & {current.invitation?.woman}</Text>

      <Accordion marginTop="24px" defaultIndex={0}>
        <form id="editForm" onSubmit={editForm.handleSubmit(editFormSubmit)}>

          <AccordionItem>
            <ModifyAccordionButton>
              <Text fontWeight="bold" fontSize="1.2rem" flex="1" textAlign="left">
                Mempelai Pria
              </Text>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={editForm.formState.errors.man_nickname?.message !== undefined}>
                  <FormLabel>Panggilan Pria</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.man_nickname ?? ""}
                    {...editForm.register("man_nickname", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.man_nickname?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.man_father?.message !== undefined}>
                  <FormLabel>Ayah Pria</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.man_father ?? ""}
                    {...editForm.register("man_father", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.man_father?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.man_mother?.message !== undefined}>
                  <FormLabel>Ibu Pria</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.man_mother ?? ""}
                    {...editForm.register("man_mother", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.man_mother?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Text fontWeight="bold" fontSize="1.2rem" flex="1" textAlign="left">
                Mempelai Wanita
              </Text>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={editForm.formState.errors.woman_nickname?.message !== undefined}>
                  <FormLabel>Panggilan Wanita</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.woman_nickname ?? ""}
                    {...editForm.register("woman_nickname", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.woman_nickname?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.woman_father?.message !== undefined}>
                  <FormLabel>Ayah Wanita</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.woman_father ?? ""}
                    {...editForm.register("woman_father", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.woman_father?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.woman_mother?.message !== undefined}>
                  <FormLabel>Ibu Wanita</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.woman_mother ?? ""}
                    {...editForm.register("woman_mother", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.woman_mother?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Text fontWeight="bold" fontSize="1.2rem" flex="1" textAlign="left">
                Informasi Pernikahan
              </Text>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={editForm.formState.errors.reception_address?.message !== undefined}>
                  <FormLabel>Alamat Resepsi</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.reception_address ?? ""}
                    {...editForm.register("reception_address", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.reception_address?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.contract_address?.message !== undefined}>
                  <FormLabel>Alamat Akad</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.contract_address ?? ""}
                    {...editForm.register("contract_address", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.contract_address?.message as any}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={editForm.formState.errors.reception_latitude?.message !== undefined}>
                  <FormLabel>GPS Resepsi</FormLabel>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Latitude
                    </InputLeftAddon>
                    <Input
                      type="number"
                      defaultValue={current.reception_latitude ?? ""}
                      {...editForm.register("reception_latitude", {valueAsNumber: true})} />
                  </InputGroup>
                  <FormErrorMessage>{editForm.formState.errors.reception_latitude?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.reception_longitude?.message !== undefined}>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Longitude
                    </InputLeftAddon>
                    <Input
                      type="number"
                      defaultValue={current.reception_longitude ?? ""}
                      {...editForm.register("reception_longitude", {valueAsNumber: true})} />
                  </InputGroup>
                  <FormErrorMessage>{editForm.formState.errors.reception_longitude?.message as any}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={editForm.formState.errors.contract_latitude?.message !== undefined}>
                  <FormLabel>GPS Akad</FormLabel>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Latitude
                    </InputLeftAddon>
                    <Input
                      type="number"
                      defaultValue={current.contract_latitude ?? ""}
                      {...editForm.register("contract_latitude", {valueAsNumber: true})} />
                  </InputGroup>
                  <FormErrorMessage>{editForm.formState.errors.contract_latitude?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.contract_longitude?.message !== undefined}>
                  <InputGroup>
                    <InputLeftAddon width="7rem">
                      Longitude
                    </InputLeftAddon>
                    <Input
                      type="number"
                      defaultValue={current.contract_longitude ?? ""}
                      {...editForm.register("contract_longitude", {valueAsNumber: true})} />
                  </InputGroup>
                  <FormErrorMessage>{editForm.formState.errors.contract_longitude?.message as any}</FormErrorMessage>
                </FormControl>

                <FormControl isInvalid={editForm.formState.errors.reception_at?.message !== undefined}>
                  <FormLabel>Tanggal Resepsi</FormLabel>
                  <Input
                    type="datetime-local"
                    defaultValue={toViewFormat(current.reception_at)}
                    {...editForm.register("reception_at", {validate: notEmpty, valueAsDate: true})} />
                  <FormErrorMessage>{editForm.formState.errors.reception_at?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.contract_at?.message !== undefined}>
                  <FormLabel>Tanggal Akad</FormLabel>
                  <Input
                    type="datetime-local"
                    defaultValue={toViewFormat(current.contract_at)}
                    {...editForm.register("contract_at", {validate: notEmpty, valueAsDate: true})} />
                  <FormErrorMessage>{editForm.formState.errors.contract_at?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Text fontWeight="bold" fontSize="1.2rem" flex="1" textAlign="left">
                Kalimat Undangan
              </Text>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl isInvalid={editForm.formState.errors.contract_title?.message !== undefined}>
                  <FormLabel>Judul Akad</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.contract_title ?? ""}
                    {...editForm.register("contract_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.contract_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.reception_title?.message !== undefined}>
                  <FormLabel>Judul Resepsi</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.reception_title ?? ""}
                    {...editForm.register("reception_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.reception_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.envelope_title?.message !== undefined}>
                  <FormLabel>Judul Amplop</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.envelope_title ?? ""}
                    {...editForm.register("envelope_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.envelope_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.upper_title?.message !== undefined}>
                  <FormLabel>Judul Atas</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.upper_title ?? ""}
                    {...editForm.register("upper_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.upper_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.gift_title?.message !== undefined}>
                  <FormLabel>Judul Hadiah</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.gift_title ?? ""}
                    {...editForm.register("gift_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.gift_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.greeting_title?.message !== undefined}>
                  <FormLabel>Judul Ucapan</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.greeting_title ?? ""}
                    {...editForm.register("greeting_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.greeting_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.story_title?.message !== undefined}>
                  <FormLabel>Judul Story</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.story_title ?? ""}
                    {...editForm.register("story_title", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.story_title?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.opening_sentence?.message !== undefined}>
                  <FormLabel>Kalimat Pembuka</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.opening_sentence ?? ""}
                    {...editForm.register("opening_sentence", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.opening_sentence?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.quote?.message !== undefined}>
                  <FormLabel>Quote</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.quote ?? ""}
                    {...editForm.register("quote", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.quote?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.gift_sentence?.message !== undefined}>
                  <FormLabel>Kalimat Hadiah</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.gift_sentence ?? ""}
                    {...editForm.register("gift_sentence", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.gift_sentence?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.greeting_warning?.message !== undefined}>
                  <FormLabel>Peringatan Kartu Ucapan</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.greeting_warning ?? ""}
                    {...editForm.register("greeting_warning", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.greeting_warning?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.closing_sentence?.message !== undefined}>
                  <FormLabel>Kalimat Penutup</FormLabel>
                  <Input
                    type="text"
                    defaultValue={current.closing_sentence ?? ""}
                    {...editForm.register("closing_sentence", {validate: notEmpty})} />
                  <FormErrorMessage>{editForm.formState.errors.closing_sentence?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

          <AccordionItem>
            <ModifyAccordionButton>
              <Text fontWeight="bold" fontSize="1.2rem" flex="1" textAlign="left">
                Pengaturan
              </Text>
              <AccordionIcon />
            </ModifyAccordionButton>
            <ModifyAccordionPanel>
              <VStack gap="10px">
                <FormControl paddingTop="12px" display="flex" alignContent="center" gap="16px">
                  <Switch
                    defaultChecked={current.ladies_first ?? false}
                    {...editForm.register("ladies_first")} />
                  <FormLabel>Wanita Lebih Dulu</FormLabel>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.video?.message !== undefined}>
                  <FormLabel>Link Video Youtube</FormLabel>
                  <InputGroup>
                    <InputLeftElement>
                      <BiVideo />
                    </InputLeftElement>
                    <Input
                      type="text"
                      defaultValue={current.video ?? ""}
                      {...editForm.register("video")} />
                  </InputGroup>
                  <FormErrorMessage>{editForm.formState.errors.video?.message as any}</FormErrorMessage>
                </FormControl>
                <FormControl isInvalid={editForm.formState.errors.music?.message !== undefined}>
                  <FormLabel>Link Musik Youtube</FormLabel>
                  <InputGroup>
                    <InputLeftElement>
                      <BiMusic />
                    </InputLeftElement>
                    <Input
                      type="text"
                      defaultValue={current.music ?? ""}
                      {...editForm.register("music")} />
                  </InputGroup>
                  <FormErrorMessage>{editForm.formState.errors.music?.message as any}</FormErrorMessage>
                </FormControl>
              </VStack>
            </ModifyAccordionPanel>
          </AccordionItem>

        </form>
      </Accordion>
    </Box>
  );
}