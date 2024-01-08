import {GetInvitationData} from "@/repositories/client/invitation-repository";
import {Card, CardBody, Text, Flex, Heading, Stack, Button, useToast} from "@chakra-ui/react";

export default function InvitationCard(props: GetInvitationData): JSX.Element {
  const onTrash = props.status >= 30 && props.status < 40;
  const toast = useToast();

  async function recoverOnClick() {
    const loader = toast({
      description: "Memulihkan undangan",
      status: "loading",
    });

    try {
      toast({
        description: "Berhasil memulihkan undangan",
        status: "success"
      });
    } catch(err: any) {
      toast({
        description: err?.message ?? "Gagal memulihkan undangan",
        status: "success"
      });
    } finally {
      toast.close(loader);
    }
  }

  function notPaidToast() {
    if (props.status >= 20) return;
    toast({
      description: "Bayar di menu Checkout",
      status: "info",
    });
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
            <Button onClick={notPaidToast}>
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
