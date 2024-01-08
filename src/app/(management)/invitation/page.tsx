"use client";

import {BiSearch, BiSolidAddToQueue} from "react-icons/bi";
import {useToggle} from "@/helpers/toggle-hook";
import CreateInvitaionModal from "@/components/create-invitation-modal";
import InvitationCard from "@/components/invitation-card";
import {useEffect, useRef, useState} from "react";
import {GetInvitationData, getInvitationByCreator, searchInvitationByCreator} from "@/repositories/client/invitation-repository";
import {useUser} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import FullScreenMessage from "@/components/full-screen-message";
import {Box, Button, Center, Divider, Flex, FormErrorMessage, HStack, Input, InputGroup, InputRightElement} from "@chakra-ui/react";
import {useForm} from "react-hook-form";

export default function InvitationPage() {
  const createModalState = useToggle();
  const [invitations, setInvitations] = useState<GetInvitationData[] | null | undefined>(undefined);
  const start = useRef(0);
  const user = useUser();
  const {register, handleSubmit, formState: {errors}} = useForm();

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

  // render status screen
  if(invitations === undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if(invitations === null) {
    return <FullScreenMessage messageType="warning">Terjadi kesalahan</FullScreenMessage>;
  }

  // render actual screen
  return (
    <Box marginTop={["52px", "52px", "0px"]} height="100%">
      {createModalState.active && <CreateInvitaionModal onClose={createModalState.disable} />}

      <Flex gap="16px">
        <form style={{flex: 1}} onSubmit={handleSubmit(searchData)}>
          <HStack>
            <Box>
              <InputGroup maxWidth="md">
                <InputRightElement>
                  <BiSearch />
                </InputRightElement>
                <Input
                  type="text"
                  placeholder="Cari undangan"
                  {...register("query")} />
                <FormErrorMessage>{errors.query?.message as string | undefined}</FormErrorMessage>
              </InputGroup>
            </Box>

            <Button type="submit">
              Cari
            </Button>
          </HStack>
        </form>
        <Button
          colorScheme="blue"
          leftIcon={<BiSolidAddToQueue />}
          onClick={createModalState.enable}>
          Buat
        </Button>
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
    </Box>
  );
}
