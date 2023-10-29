import {uniqueId} from "@/helpers/utils";
import {Spinner, Toast, ToastIntent, ToastTitle} from "@fluentui/react-components";

export function loadingToast(dispatcher: (content: any, options?: any) => void, message?: string) {
  const toastId = uniqueId();

  dispatcher(
    <Toast>
      <ToastTitle media={<Spinner size="tiny" />}>{message ?? "Mengirim perubahan"}</ToastTitle>
    </Toast>,
    {
      toastId,
      timeout: -1,
    },
  );

  return toastId;
}

export function resolveToast(updater: (options: any) => void, toastId: string, intent: ToastIntent, message: string) {
  updater({
    content: (
      <Toast>
        <ToastTitle>{message}</ToastTitle>
      </Toast>
    ),
    intent: intent,
    toastId,
    timeout: 5000,
  });
}

