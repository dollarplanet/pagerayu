"use client";

import {useEffect} from "react";
import useGetData from "./use-get-data";
import {Box, Breadcrumb, BreadcrumbItem, Card, CardBody, CardHeader, Flex, Heading, LinkBox, Text, VStack} from "@chakra-ui/react";
import Link from "next/link";
import Image from "next/image";

export default function() {
  const {response} = useGetData();

  useEffect(() => {console.log(response);}, [response]);

  return (
    <Box>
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

      <Box>
        <Card maxW="md" p="1rem" variant="outline" bgColor="teal.50">
          <LinkBox as={Link} href="/dashboard">
            <CardHeader>
              <Box>
                <Heading size="sm">Transaksi Tertunda</Heading>
                <Box color="gray" fontSize="xs">
                  <Text>23 Februari 2025 - 05:00</Text>
                  <Text>INV/45/13482346348</Text>
                </Box>
              </Box>
            </CardHeader>
            <CardBody>
              <Text color="gray" fontSize="xs">Waktu untuk membayar</Text>
              <Heading size="lg">
                23:45:27
              </Heading>
              <Text mb="2rem">Klik disini untuk membayar</Text>

              <Flex gap="1rem">
                <Box w="75px" h="75px">
                  <Image alt="Bank logo" width={200} height={200} src="/payments/mandiri.png" style={{
                    objectFit: "contain"
                  }} />
                </Box>
                <Box>
                  <Text>Virtual Account</Text>
                  <Heading size="md">Mandiri</Heading>
                </Box>
              </Flex>

              <VStack gap="1rem" align="stretch">
                <Box>
                  <Flex justify="space-between" align="center">
                    <Box>
                      <Text color="gray" fontSize="0.6rem">Putri Herwana & Topik Indrawan</Text>
                      <Text fontSize="sm">anwar</Text>
                    </Box>
                    <Text>Rp 35.000</Text>
                  </Flex>
                </Box>
                <Box>
                  <Flex justify="space-between" align="center">
                    <Box>
                      <Text color="gray" fontSize="0.6rem">Putri Herwana & Topik Indrawan</Text>
                      <Text fontSize="sm">anwar</Text>
                    </Box>
                    <Text>Rp 35.000</Text>
                  </Flex>
                </Box>
                <Box>
                  <Flex justify="space-between" align="center">
                    <Box>
                      <Text color="gray" fontSize="0.6rem">Putri Herwana & Topik Indrawan</Text>
                      <Text fontSize="sm">anwar</Text>
                    </Box>
                    <Text>Rp 35.000</Text>
                  </Flex>
                </Box>
                <Box>
                  <Flex justify="space-between" align="center">
                    <Box>
                      <Text color="gray" fontSize="0.6rem">Putri Herwana & Topik Indrawan</Text>
                      <Text fontSize="sm">anwar</Text>
                    </Box>
                    <Text>Rp 35.000</Text>
                  </Flex>
                </Box>
              </VStack>
            </CardBody>
          </LinkBox>
        </Card>
      </Box>
    </Box>
  );
}