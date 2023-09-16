"use client";

import {BiSolidAddToQueue} from "react-icons/bi";
import {useToggle} from "@/helpers/toggle_hook";
import CreateInvitaionModal from "@/components/create_invitation_modal";
import InvitationCard from "@/components/invitation_card/invitation_card";
import {useSellerInvitationSnap} from "@/repositories/client_invitation_repo";

export default function InvitationContent(): JSX.Element {
  const createModalState = useToggle();
  const data = useSellerInvitationSnap();

  return (
    <div className='h-full'>
      {createModalState.active && <CreateInvitaionModal onClose={createModalState.disable} />}

      <div className='flex mb-2 items-end'>
        <h1 className='grow text-xl font-bold'>Undangan</h1>
        <button onClick={createModalState.enable} type='button' className='form-button flex items-center gap-2'>
          <p>Buat</p>
          <BiSolidAddToQueue />
        </button>
      </div>
      <hr className='mb-4' />
      {data && data.map(function(value) {
        return <InvitationCard key={value.id} url={value.id} data={value.data() as any} />;
      })}
    </div>
  );
}
