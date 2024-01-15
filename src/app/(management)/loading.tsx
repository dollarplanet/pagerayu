import {FullScreenMessage} from "@/components/full-screen-message";

export default function ManagementLoading(): JSX.Element {
  return (
    <FullScreenMessage messageType="loading">Memuat konten</FullScreenMessage>
  );
}
