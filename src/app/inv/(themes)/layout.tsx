import {Toaster} from "react-hot-toast";
import "react-image-gallery/styles/css/image-gallery.css";

export default function({children}: {children: React.ReactNode}) {
  return (
    <>
      <Toaster />
      {children}
    </>
  );
}