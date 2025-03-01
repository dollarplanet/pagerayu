import dynamic from "next/dynamic";

const Modal = dynamic(() => import("@/app/(authenticated)/transaction/@modal/cancel/modal").then(mod => mod.Modal));

export default async function Page() {
  return (
    <Modal />
  );
}