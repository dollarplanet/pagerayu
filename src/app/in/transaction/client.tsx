"use client";
import useGetData from "./use-get-data";
import {Accordion, AccordionButton, AccordionIcon, AccordionItem, AccordionPanel, Box, Button, Card, CardBody, CardFooter, Flex, FormControl, FormErrorMessage, Heading, HStack, Input, InputGroup, InputRightElement, Text, VStack} from "@chakra-ui/react";
import {money} from "@/helpers/utils";
import Link from "next/link";
import {doubleNumber, indonesianFormatShort} from "@/helpers/date-formatter";
import {useTimer} from "react-timer-hook";
import {BiHelpCircle, BiSearch} from "react-icons/bi";
import {useForm} from "react-hook-form";

export default function() {
  const {response, getData, done, invoices} = useGetData();
  const {register, handleSubmit, formState: {errors}} = useForm();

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
    <Box pb="40px">
      <Heading>Transaksi</Heading>

      <VStack gap="2rem" align="stretch" mt="1rem">
        {(response.state == "success") && response.data?.pending && <Box>
          <Text my="1rem">
            Anda memiliki 1 transaksi tertunda, transaksi akan dibatalkan otomatis jika waktu habis atau anda membuat transaksi lainnya.
          </Text>
          <Heading size="md">
            Transaksi tertunda
          </Heading>
          <Card as={Link} href={response.data?.pending?.url ?? "/"} maxW="md" mt="1rem" variant="outline" border="1px solid blue" bgColor="blue.100">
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
          </Card>
        </Box>}

        <Box>
          <Heading size="md">
            Riwayat transaksi
          </Heading>

          <form style={{flex: 1}} onSubmit={handleSubmit((data) => getData(data.query))}>
            <Flex mt="1rem" gap="1rem">
              <Button isLoading={response.state == "loading"} type="submit" colorScheme="teal">
                Cari
              </Button>
              <FormControl>
                <InputGroup maxWidth="md">
                  <InputRightElement>
                    <BiSearch />
                  </InputRightElement>
                  <Input
                    type="text"
                    placeholder="Cari transaksi"
                    {...register("query")} />
                </InputGroup>
                <FormErrorMessage>{errors.query?.message as string | undefined}</FormErrorMessage>
              </FormControl>
            </Flex>
          </form>

          <Accordion mt="1rem">
            {invoices.map(val => (
              <AccordionItem>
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
                      {(val.items as any[])?.map(item => (
                        <Flex justify="space-between">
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
          <Flex paddingY="40px" width="100%" justify="center">

            {!done.current && (response.state != "loading") && <Button
              colorScheme="blue"
              onClick={() => getData()}>
              Tampilkan Lagi
            </Button>}
          </Flex>
        </Box>
      </VStack>
    </Box>
  );
}