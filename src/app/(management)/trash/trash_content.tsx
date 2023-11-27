import InvitationCard from "@/components/invitation_card";
import {useTrashInvitationSnap} from "@/repositories/invitation_repo";

export default function() {
  const data = useTrashInvitationSnap();

  return (
    <div className='h-full'>
      <h1 className='grow text-xl font-bold px-4 py-7'>Pulihkan</h1>
      <div className="divider m-0 mb-4" />

      {data && data.map(function(value) {
        return <InvitationCard trash key={value.id} url={value.id} data={value.data() as any} />;
      })}
    </div>
  );
}
