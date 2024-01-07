import {ToastLoadingContent} from "@/components/toast-loading-content";
import {toastOptions} from "@/components/toast-options";
import {toast} from "react-toastify";
import {GetInvitationData} from "@/repositories/client/invitation-repository";
import {Card, CardBody, Text, Flex, Heading, Stack, Button} from "@chakra-ui/react";

export default function InvitationCard(props: GetInvitationData): JSX.Element {
  const onTrash = props.status >= 30 && props.status < 40;

  async function recoverOnClick() {
    const toastid = toast.loading(<ToastLoadingContent message="Memulihkan undangan" />, toastOptions);
    try {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: "Berhasil memulihkan undangan",
          type: "success",
        },
      );
    } catch(err: any) {
      toast.update(
        toastid,
        {
          ...toastOptions,
          render: err?.message ?? "Gagal memulihkan undangan",
          type: "error",
        },
      );
    }
  }

  return (
    <Card>
      <CardBody>
        <Flex direction={["column", "column", "row"]}>
          <Stack flex="1" gap="0">
            <Heading size="md">
              {props.man} & {props.woman}
            </Heading>
            <Text>
              pagerayu.com/from/<span style={{fontWeight: "bold", color: "teal"}}>{props.url}</span>
            </Text>
          </Stack>

          <Flex marginTop={["10px", "10px", "0px"]} gap="5px" direction={["column", "column", "row"]}>
            <Button>
              {props.status < 20 ? "Belum Bayar" : "Lunas"}
            </Button>
            {onTrash && <Button colorScheme="red" onClick={recoverOnClick}>
              Pulihkan
            </Button>}
          </Flex>
        </Flex>
      </CardBody>
    </Card>
  );
}
