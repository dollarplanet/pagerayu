"use client";

import {useEffect} from "react";
import useGetData from "./use-get-data";
import {Box, Breadcrumb, BreadcrumbItem, Card, CardBody, CardFooter, Heading, Modal, ModalContent, ModalOverlay, Text, useDisclosure} from "@chakra-ui/react";
import {FullScreenMessage} from "@/components/full-screen-message";
import {money} from "@/helpers/utils";

export default function() {
  const {response} = useGetData();
  const loader = useDisclosure();

  useEffect(() => {
    if(response.state === "loading") {
      loader.onOpen();
    } else {
      loader.onClose();
    }
  }, [response]);

  return (
    <Box>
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
          <Text>transaksi</Text>
        </BreadcrumbItem>
      </Breadcrumb>
      <Heading>Transaksi</Heading>

      <Text my="1rem">
        Anda memiliki 1 transaksi tertunda, transaksi akan dibatalkan otomatis jika waktu habis atau anda membuat transaksi lainnya.
      </Text>
      <Heading size="md">
        Transaksi tertunda
      </Heading>
      <Card maxW="md" mt="1rem" variant="outline" bgColor="green.100">
        <CardBody>
          <Heading size="sm">
            {response.data?.pending[0].external_id}
          </Heading>
          <Text>{money(response.data?.pending[0].price ?? 0)}</Text>
        </CardBody>
        <CardFooter>
          <Text>Klik disini untuk melanjutkan transaksi</Text>
        </CardFooter>
      </Card>
    </Box>
  );
}