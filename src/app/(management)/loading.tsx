import FullScreenMessage from "@/components/full_screen_message/full_screen_message";

export default function ManagementLoading(): JSX.Element {
  return (
    <FullScreenMessage messageType="loading">Memuat konten ...</FullScreenMessage>
  );
}
