import dynamic from "next/dynamic";

const Modal = dynamic(() => import("@/app/stagging/@modal/checkout/modal"));

export default async function({searchParams}: any) {

  return (
    <Modal theme={searchParams.theme} />
  );
}