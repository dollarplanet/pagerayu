import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {zodCreateInvitationForm} from "@/zods/zod-create-invitation";
import {useToast} from "@chakra-ui/react";
import {useRouter, useSearchParams} from "next/navigation";
import {useState} from "react";
import {z} from "zod";

export default function() {
  const [response, setResponse] = useState<ApiRes<undefined>>({
    state: "init",
  });
  const params = useSearchParams();
  const router = useRouter();
  const toast = useToast();

  async function createInvitation(data: z.infer<typeof zodCreateInvitationForm>) {
    try {
      setResponse({
        state: "loading",
      });
      toast({
        description: "Membuat Undangan",
        status: "loading",
      });
      await api.post("/api/invitation/manage", {
        json: {
          theme: parseInt(params.get("id")!),
          ...data
        },
      });
      setResponse({
        state: "success",
      });
      router.push("/in/invitation");
    } catch(err: any) {
      setResponse({
        state: "fail",
        message: err.message,
      });
    } finally {
      toast.closeAll();
    }
  }

  return {response, createInvitation};
}