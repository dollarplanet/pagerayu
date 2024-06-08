"use client";
import {doubleNumber, indonesianFormatShort} from "@/helpers/date-formatter";
import {money} from "@/helpers/utils";
import {
  Accordion,
  Text,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Flex,
  Heading,
  VStack,
  Card,
  CardBody,
  HStack,
  Link,
} from "@chakra-ui/react";
import getTransactionDataAction, {GetTransactionAction} from "./get-transaction-data-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";
import {EmptyData} from "@/components/empty-data";
import {BiHelpCircle} from "react-icons/bi";
import {useTimer} from "react-timer-hook";
import {DataFallback} from "./fallback";
import Input from "@/components/input";
import Button from "@/components/button";

export default function(props: GetTransactionAction & {query?: string}) {
  const [data, setData] = useState(props.success ?? []);
  const [isDone, setIsDone] = useState(props.done ?? true);
  const loading = useRef(false);
  const cursor = useRef(props.cursor ?? 0);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    if(loading.current) return;
    loading.current = true;
    const res = await getTransactionDataAction({
      cursor: cursor.current,
      query: props.query,
    });

    cursor.current = res.cursor ?? 0;
    loading.current = false;
    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.success ?? [])];
    });
  }

  useEffect(() => {
    if(loaderShowed && !loading.current) {
      getData();
    }
  }, [loaderShowed]);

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
    <VStack gap="2rem" align="stretch" mt="1rem">
      {props.pending && <Box>
        <Text my="1rem">
          Anda memiliki 1 transaksi tertunda, transaksi akan dibatalkan otomatis jika waktu habis atau anda membuat transaksi lainnya.
        </Text>
        <Heading size="md">
          Transaksi tertunda
        </Heading>
        <Card as={Link} href={props.pending?.url ?? "/"} maxW="md" mt="1rem" variant="outline">
          <CardBody>
            <Box rounded="2rem" h="5px" w="100%" mb="2rem" bgImage="linear-gradient(to right, teal, #87CEEB, teal)" bgPos="bottom" bgSize="30px 5px" bgRepeat="repeat-x" />
            <Heading size="md">
              {props.pending?.externalId}
            </Heading>
            <Text>{money(props.pending?.price ?? 0)}</Text>
            <Text color="blue.600" mt="1rem" fontWeight="medium" fontSize="x-small">Bayar Sebelum</Text>
            <Text>{indonesianFormatShort(props.pending?.expiredAt as any)}</Text>
            <Text mt="1rem" fontWeight="medium" fontSize="x-small">Waktu Tersisa</Text>
            <Countdown expiryTimestamp={new Date((props.pending?.expiredAt ?? 0))} />
            <HStack mt="1rem" fontSize="small" color="blue.600">
              <BiHelpCircle />
              <Text>Klik kartu ini untuk membayar</Text>
            </HStack>
          </CardBody>
        </Card>
      </Box>}

      <Box>
        <Heading size="md">
          Riwayat transaksi
        </Heading>

        <form action='/in/transaction' className='flex gap-4 max-w-md mb-4 mt-4'>
          <Input outClass='flex-1' type='text' name='query' placeholder={props.query ? props.query : 'Cari Transaksi'} />
          <Button type="submit">
            Cari
          </Button>
        </form>

        {(props.success?.length === 0) && <EmptyData />}

        <Box key={Math.random()}>
          <Accordion mt="1rem">
            {data.map(val => (
              <AccordionItem key={val.id}>
                <AccordionButton>
                  <Flex w="100%">
                    <VStack align="start" gap="0" flex="1">
                      <Heading size="xs">
                        {val.externalId}
                      </Heading>
                      <Text fontSize="x-small" fontWeight="bold" color="gray">{indonesianFormatShort(val.paidAt as any)}</Text>
                      <Text>{money(val.price ?? 0)}</Text>
                    </VStack>
                    <AccordionIcon />
                  </Flex>
                </AccordionButton>
                <AccordionPanel maxW="lg" pos="relative">
                  <Box zIndex={10} transform="rotate(-30deg)" opacity="0.3" rounded="md" pos="absolute" top="30px" left="8rem" p="5px" border="2px solid green">
                    <Text fontSize="x-large" color="green" fontWeight="bold">LUNAS</Text>
                  </Box>
                  <Flex justify="space-between">
                    <VStack gap="0" textAlign="start" align="start">
                      <Text fontSize="x-small">Metode</Text>
                      <Heading size="xs">{val.channel}</Heading>
                    </VStack>
                    <VStack gap="0" textAlign="end" align="end">
                      <Text fontSize="x-small">Tanggal</Text>
                      <Heading size="xs">{indonesianFormatShort(val.paidAt as any)}</Heading>
                    </VStack>
                  </Flex>
                  <VStack mt="1rem" gap="0" textAlign="start" align="start">
                    <Text fontWeight="bold" fontSize="x-small">Undangan :</Text>
                    <VStack mt="10px" fontSize="x-small" w="100%" align="stretch">
                      {(val.items as any[])?.map((item) => (
                        <Flex key={item.name} justify="space-between">
                          <Text flex="1">{item.name}</Text>
                          <Text>{money(item.price ?? 0)}</Text>
                        </Flex>
                      ))}
                    </VStack>
                  </VStack>
                </AccordionPanel>
              </AccordionItem>
            ))}
          </Accordion>
        </Box>

        <div className='w-full'>
          {!isDone && <div ref={ref} className="w-full">
            <DataFallback />
          </div>}
        </div>
      </Box>
    </VStack>
  );
}