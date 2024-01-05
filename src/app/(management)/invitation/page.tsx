"use client";

import {BiSolidAddToQueue} from "react-icons/bi";
import {useToggle} from "@/helpers/toggle-hook";
import CreateInvitaionModal from "@/components/create-invitation-modal";
import InvitationCard from "@/components/invitation-card";
import {useEffect, useRef, useState} from "react";
import {GetInvitationData, getInvitationByCreator} from "@/repositories/client/invitation-repository";
import {useUser} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import FullScreenMessage from "@/components/full-screen-message";

export default function InvitationPage() {
  const createModalState = useToggle();
  const [invitations, setInvitations] = useState<GetInvitationData[] | null | undefined>(undefined);
  const start = useRef(0);
  const user = useUser();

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
    <div className='h-full'>
      {createModalState.active && <CreateInvitaionModal onClose={createModalState.disable} />}

      <div className='flex items-center px-4 justify-between'>
        <h1 className='grow text-xl font-bold py-7'>Undangan</h1>
        <button onClick={createModalState.enable} className='but-primary'>
          <p>Buat</p>
          <BiSolidAddToQueue />
        </button>
      </div>
      <div className="divider m-0 mb-4" />

      {invitations && invitations.map(function(value) {
        return <InvitationCard key={value.id} {...value} />;
      })}
    </div>
  );
}
