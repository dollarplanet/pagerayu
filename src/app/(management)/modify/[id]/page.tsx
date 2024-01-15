"use client";

import {FloatingActionButton} from "@/components/floating-action-button";
import {FullScreenMessage} from "@/components/full-screen-message";
import {notEmpty} from "@/helpers/validators";
import {getInvitationForUpdate} from "@/repositories/client/invitation-repository";
import {Accordion, AccordionIcon, AccordionItem, Text, FormControl, FormLabel, Input, FormErrorMessage, VStack, Box, Button} from "@chakra-ui/react";
import {useEffect, useState} from "react";
import {useForm} from "react-hook-form";
import {BiSave} from "react-icons/bi";
import {ModifyAccordionButton, ModifyAccordionPanel} from "@/app/(management)/modify/[id]/modify-accordions";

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
    <Box marginTop={["64px", "64px", "0px"]}>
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
        </form>
      </Accordion>
    </Box>
  );
}