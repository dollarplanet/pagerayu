import {api} from "@/helpers/api";
import {ApiRes} from "@/models/api-res";
import {zodCreateInvitationForm} from "@/zods/zod-create-invitation";
import {useRouter, useSearchParams} from "next/navigation";
import {useState} from "react";
import {z} from "zod";

export default function() {
  const [response, setResponse] = useState<ApiRes<undefined>>({
    state: "init",
  });
  const params = useSearchParams();
  const router = useRouter();

  async function createInvitation(data: z.infer<typeof zodCreateInvitationForm>) {
    try {
      setResponse({
        state: "loading",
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
    }
  }

  return {response, createInvitation};
}