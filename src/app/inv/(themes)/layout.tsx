import {Toaster} from "react-hot-toast";

export default function({children}: {children: React.ReactNode}) {
  return (
    <>
      <Toaster />
      {children}
    </>
  );
}