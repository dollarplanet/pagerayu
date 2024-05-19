"use client";
import {
  Badge,
  Text,
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  HStack,
  Heading,
  Stack,
  VStack,
  useToast,
  useBoolean,
} from "@chakra-ui/react";
import {useCallback, useState} from "react";
import {BiSolidCheckCircle, BiCircle} from "react-icons/bi";
import {money} from "@/helpers/utils";
import {GetUnpaid} from "./get-unpaid-action";
import checkoutAction from "./checkout-action";
import {useRouter} from "next/navigation";

export default function({data}: {data: GetUnpaid}) {
  const toast = useToast();
  const [selected, setSelected] = useState<(number)[]>([]);
  const router = useRouter();
  const [isLoading, {on, off}] = useBoolean(false);

  const totalPrice = useCallback(() => {
    let price = 0;
    const all = data.filter((val) => selected.includes(val.id));
    for(const item of(all ?? [])) {
      price += item.tag;
    }
    return price;
  }, [selected]);

  const select = useCallback((id: number) => {
    setSelected((prev) => {
      if((prev.length > 9) && !prev.includes(id)) {
        toast({
          description: "Maksimal 10 undangan untuk setiap pembayaran",
          status: "info",
          duration: 3000,
        });
        return prev;
      }

      if(prev.includes(id)) {
        return prev.filter((cur) => cur !== id);
      } else {
        return [...prev, id];
      }
    });
  }, []);

  const onCheckout = async () => {
    on();
    const res = await checkoutAction({invitations: selected});

    if(res.error) {
      toast({
        description: res.error,
        status: "error",
      });
      off();
    } else if(res.url) {
      router.replace(res.url);
    }
  };

  return (
    <Box>
      <Heading>Bayar Undangan</Heading>

      <Text my="1rem">
        Centang undangan yang akan dibayar, maksimal 10 undangan per transaksi. Mohon jangan sampai salah pilih.
      </Text>

      {(totalPrice() > 0) && <Box ml="-1rem" zIndex={200} w={["100%", "100%", "calc(100% - 250px)"]} h="75px" bgColor="teal.600" pos="fixed" bottom="0">
        <Flex align="center" h="100%" px="20px">
          <VStack flex="1" h="100%" align="stretch" color="white" justify="center">
            <Text fontSize="0.5rem">
              Total harga :
            </Text>
            <Text fontWeight="bold">
              {money(totalPrice())}
            </Text>
          </VStack>
          <Button isLoading={isLoading} onClick={onCheckout} rightIcon={<Badge p="5px" colorScheme="red" variant="solid" rounded="md">{selected.length}</Badge>}>
            Bayar
          </Button>
        </Flex>
      </Box>}

      <VStack align="stretch" pb="75px">
        {data.map((val, index) => {
          const checkVisible = (val.status < 15) && ((selected.length < 10) || selected.includes(val.id));
          return (
            <Card
              key={val.id.toString()}
              bgColor={val.status >= 15 ? "gray.300" : undefined}
              onClick={isLoading ? undefined : (() => (val.status < 15) && select(val.id))}
              cursor={val.status < 15 ? "pointer" : undefined}
              _hover={val.status < 15 ? {
                bgColor: "teal.50",
              } : undefined}>
              <CardBody>
                <Flex align="center" gap="1rem">
                  {checkVisible && (selected.includes(val.id) ? <BiSolidCheckCircle color="green" size="2rem" /> : <BiCircle color="grey" size="2rem" />)}
                  <Stack flex="1" gap="0">
                    <HStack>
                      <Badge>
                        {index + 1}
                      </Badge>
                      <Heading size="sm">
                        {val.man} & {val.woman}
                      </Heading>
                    </HStack>
                    <Text>
                      pagerayu.com/from/<span style={{fontWeight: "bold", color: "teal"}}>{val.url}</span>
                    </Text>
                    <Text fontWeight="bold" textColor="orange.500" fontSize="0.7rem">
                      {val.status >= 15 ? "Menunggu pembayaran" : money(val.tag)}
                    </Text>
                  </Stack>
                </Flex>
              </CardBody>
            </Card>
          );
        })}
      </VStack>
    </Box>
  );
}