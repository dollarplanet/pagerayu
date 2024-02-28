"use client";

import {Badge, Text, Box, Button, Card, CardBody, Flex, HStack, Heading, Modal, ModalContent, ModalOverlay, Stack, VStack, useDisclosure, useToast, BreadcrumbItem, Breadcrumb} from "@chakra-ui/react";
import {FullScreenMessage} from "@/components/full-screen-message";
import {useCallback, useEffect} from "react";
import {BiSolidCheckCircle, BiCircle} from "react-icons/bi";
import {money} from "@/helpers/utils";
import useCheckout from "./use-checkout";
import {useRouter} from "next/navigation";

export default function() {
  const {checkout, checkoutNow, unpaid, selected, setSelected} = useCheckout();
  const loader = useDisclosure({
    defaultIsOpen: true,
  });
  const toast = useToast();
  const router = useRouter();

  const totalPrice = useCallback(() => {
    let price = 0;
    const all = unpaid.data?.filter((val) => selected.includes(val.id));
    for(const item of(all ?? [])) {
      price += item.tag * 1000;
    }
    return price;
  }, [selected]);

  useEffect(() => {
    if ((checkout.state === "success") && (checkout.data)) {
      router.push(checkout.data);
    }
    if((unpaid.state === "loading") || (checkout.state === "loading")) {
      loader.onOpen();
    } else {
      loader.onClose();
    }
  }, [unpaid, checkout]);

  const select = useCallback((id: bigint | number) => {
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

  return (
    <Box paddingBottom="64px" marginTop={["64px", "64px", "0px"]}>
      {/* Loading dialog */}
      <Modal isOpen={loader.isOpen} onClose={() => {}}>
        <ModalOverlay />
        <ModalContent background="transparent" shadow="none">
          <FullScreenMessage messageType="loading">Mohon tunggu ...</FullScreenMessage>
        </ModalContent>
      </Modal>
      
      <Breadcrumb>
        <BreadcrumbItem>
          <Text>dashboard</Text>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <Text>checkout</Text>
        </BreadcrumbItem>
      </Breadcrumb>
      <Heading>Bayar Undangan</Heading>

      <Text my="1rem">
        Centang undangan yang akan dibayar, maksimal 10 undangan per transaksi. Mohon jangan sampai salah pilih.
      </Text>

      {(totalPrice() > 0) && <Box zIndex={200} w={["100%", "100%", "calc(100% - 250px)"]} h="75px" bgColor="teal.600" pos="fixed" bottom="0">
        <Flex align="center" h="100%" px="20px">
          <VStack flex="1" h="100%" align="stretch" color="white" justify="center">
            <Text fontSize="0.5rem">
              Total harga :
            </Text>
            <Text fontWeight="bold">
              {money(totalPrice())}
            </Text>
          </VStack>
          <Button onClick={() => checkoutNow(selected)} rightIcon={<Badge p="5px" colorScheme="red" variant="solid" rounded="md">{selected.length}</Badge>}>
            Bayar
          </Button>
        </Flex>
      </Box>}

      <VStack align="stretch" pb="75px">
        {unpaid.data?.map((val, index) => {
          const checkVisible = (val.status < 15) && ((selected.length < 10) || selected.includes(val.id));
          return (
            <Card
              key={val.id.toString()}
              bgColor={val.status >= 15 ? "gray.300" : undefined}
              onClick={() => (val.status < 15) && select(val.id)}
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
                      <Heading size="md">
                        {val.man} & {val.woman}
                      </Heading>
                    </HStack>
                    <Text>
                      pagerayu.com/from/<span style={{fontWeight: "bold", color: "teal"}}>{val.url}</span>
                    </Text>
                    <Text fontWeight="bold" textColor="orange.500" fontSize="0.7rem">
                      {val.status >= 15 ? "Menunggu pembayaran" : money(val.tag * 1000)}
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