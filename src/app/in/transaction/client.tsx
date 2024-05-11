"use client";

import {useEffect} from "react";
import useGetData from "./use-get-data";
import {
  Box,
  Card,
  CardBody,
  CardFooter,
  Heading,
  HStack,
  Modal,
  ModalContent,
  ModalOverlay,
  Text,
  useDisclosure,
} from "@chakra-ui/react";
import {FullScreenMessage} from "@/components/full-screen-message";
import {money} from "@/helpers/utils";
import Link from "next/link";
import {doubleNumber, indonesianFormatShort} from "@/helpers/date-formatter";
import {useTimer} from "react-timer-hook";
import {BiHelpCircle} from "react-icons/bi";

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

  const Countdown = (props: {expiryTimestamp: Date}) => {
    const {hours, minutes, seconds} = useTimer({
      expiryTimestamp: props.expiryTimestamp,
    });

    return (
      <Box>
        <HStack color="gray" fontSize="x-large" fontWeight="bold">
          <Text>{doubleNumber(hours)}</Text>
          <Text>:</Text>
          <Text>{doubleNumber(minutes)}</Text>
          <Text>:</Text>
          <Text color="gray.600">{doubleNumber(seconds)}</Text>
        </HStack>
      </Box>
    );
  };

  return (
    <Box>
      {/* Loading dialog */}
      <Modal isOpen={loader.isOpen} onClose={() => {}}>
        <ModalOverlay />
        <ModalContent background="transparent" shadow="none">
          <FullScreenMessage messageType="loading">Mohon tunggu ...</FullScreenMessage>
        </ModalContent>
      </Modal>

      <Heading>Transaksi</Heading>

      <Text my="1rem">
        Anda memiliki 1 transaksi tertunda, transaksi akan dibatalkan otomatis jika waktu habis atau anda membuat transaksi lainnya.
      </Text>
      <Heading size="md">
        Transaksi tertunda
      </Heading>
      {(response.state == "success") && response.data?.pending && <Card as={Link} href={response.data?.pending?.url ?? "/"} maxW="md" mt="1rem" variant="outline" border="1px solid blue" bgColor="blue.100">
          <CardBody>
            <Heading size="md">
              {response.data?.pending.externalId}
            </Heading>
            <Text>{money(response.data?.pending.price ?? 0)}</Text>
            <Text color="blue.600" mt="1rem" fontWeight="medium" fontSize="x-small">Bayar Sebelum</Text>
            <Text>{indonesianFormatShort(response.data?.pending.expiredAt as any)}</Text>
            <Text mt="1rem" fontWeight="medium" fontSize="x-small">Waktu Tersisa</Text>
            <Countdown expiryTimestamp={new Date((response.data?.pending?.expiredAt ?? 0))} />
          </CardBody>
          <CardFooter>
            <HStack fontSize="small" color="blue.600">
              <BiHelpCircle />
              <Text>Klik kartu ini untuk membayar</Text>
            </HStack>
          </CardFooter>
        </Card>}
    </Box>
  );
}