"use client";

import { BiSolidAddToQueue } from "react-icons/bi";
import { useToggle } from "@/helpers/toggle-hook";
import CreateInvitaionModal from "@/components/create-invitation-modal";
import InvitationCard from "@/components/invitation-card";
import { useSellerInvitationSnap } from "@/repositories/client/invitation-repo";

export default function InvitationPage () {
  const createModalState = useToggle();
  const data = useSellerInvitationSnap();

  return (
    <div className='h-full'>
      { createModalState.active && <CreateInvitaionModal onClose={ createModalState.disable } /> }

      <div className='flex items-center px-4 justify-between'>
        <h1 className='grow text-xl font-bold py-7'>Undangan</h1>
        <button onClick={ createModalState.enable } className='but-primary'>
          <p>Buat</p>
          <BiSolidAddToQueue />
        </button>
      </div>
      <div className="divider m-0 mb-4" />

      { data && data.map( function ( value ) {
        return <InvitationCard key={ value.id } url={ value.id } data={ value as any } />;
      } ) }
    </div>
  );
}
