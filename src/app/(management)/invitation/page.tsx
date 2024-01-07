"use client";

import {BiSearch, BiSolidAddToQueue} from "react-icons/bi";
import {useToggle} from "@/helpers/toggle-hook";
import CreateInvitaionModal from "@/components/create-invitation-modal";
import InvitationCard from "@/components/invitation-card";
import {useEffect, useRef, useState} from "react";
import {GetInvitationData, getInvitationByCreator} from "@/repositories/client/invitation-repository";
import {useUser} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import FullScreenMessage from "@/components/full-screen-message";
import {Box, Button, Divider, Flex, FormErrorMessage, Input, InputGroup, InputRightElement} from "@chakra-ui/react";
import {useForm} from "react-hook-form";
import {notEmpty} from "@/helpers/validators";

export default function InvitationPage() {
  const createModalState = useToggle();
  const [invitations, setInvitations] = useState<GetInvitationData[] | null | undefined>(undefined);
  const start = useRef(0);
  const user = useUser();
  const {register, formState: {errors}} = useForm();

  // get invitations on user state change
  useEffect(() => {
    getData();
  }, [user]);

  async function getData() {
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

  // render status screen
  if(invitations === undefined) {
    return <FullScreenMessage messageType="loading">Tunggu sebentar</FullScreenMessage>;
  } else if(invitations === null) {
    return <FullScreenMessage messageType="warning">Terjadi kesalahan</FullScreenMessage>;
  }

  // render actual screen
  return (
    <Box marginTop={["52px", "52px", "0px"]}>
      {createModalState.active && <CreateInvitaionModal onClose={createModalState.disable} />}

      <Flex gap="16px">
        <Box flex="1">
          <form>
            <InputGroup maxWidth="md">
              <InputRightElement>
                <BiSearch />
              </InputRightElement>
              <Input
                type="text"
                placeholder="Cari undangan"
                {...register("query", {validate: notEmpty})} />
              <FormErrorMessage>{errors.query?.message as string | undefined}</FormErrorMessage>
            </InputGroup>
          </form>
        </Box>
        <Button
          colorScheme="blue"
          leftIcon={<BiSolidAddToQueue />}
          onClick={createModalState.enable}>
          Buat
        </Button>
      </Flex>

      <Divider marginTop="16px" marginBottom="16px" width="100%" />

      <Flex gap="5px" direction="column">
        {invitations && invitations.map(function(value) {
          return <InvitationCard key={value.url} {...value} />;
        })}
      </Flex>
    </Box>
  );
}
