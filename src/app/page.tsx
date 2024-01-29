"use client";

import {GoogleLogo} from "@/components/google-logo";
import {Avatar, AvatarGroup, Box, Button, Card, CardBody, CardHeader, Divider, Flex, HStack, Heading, SimpleGrid, Text, VStack} from "@chakra-ui/react";
import {signIn} from "next-auth/react";
import {BiChevronsLeft, BiChevronsRight} from "react-icons/bi";
import {motion} from "framer-motion";

export default function() {
  return (
    <Box>
      <Flex
        padding={["36px", "36px", "100px"]}
        direction={["column", "column", "row"]}>
        <VStack gap="32px" align="start" flex="1">
          <Text fontWeight="900">Pagerayu.com</Text>
          <Heading fontWeight="900">Undangan Pernikahan Online</Heading>
          <Flex gap="12px">
            <Box display={["none", "none", "block"]}>
              <AvatarGroup max={3}>
                <Avatar bg="red.300" name="P" />
                <Avatar bg="blue.300" name="G" />
                <Avatar bg="orange.300" name="R" />
              </AvatarGroup>
            </Box>
            <Text flex="1" color="gray">Sebarkan momen bahagia anda dengan undangan yang istimewa hanya <span style={{fontWeight: "bold"}}>Rp 70k</span> (1 harga untuk semua tema), masuk dan buat sekarang!</Text>
          </Flex>
          <HStack alignSelf="center">
            <motion.div
              animate={{
                x: [0, 15, 0],
                scale: [1, 0.7, 1]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                opacity: {
                  duration: 0.5,
                  repeat: Infinity
                }
              }}>
              <BiChevronsRight size="2rem" />
            </motion.div>
            <Button
              onClick={() => signIn("google", {callbackUrl: "/dashboard"})}
              leftIcon={<GoogleLogo />}
              variant="outline">
              Masuk dengan Google
            </Button>
            <motion.div
              animate={{
                x: [0, -15, 0],
                scale: [1, 0.7, 1]
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                opacity: {
                  duration: 0.5,
                  repeat: Infinity
                }
              }}>

              <BiChevronsLeft size="2rem" />
            </motion.div>
          </HStack>
        </VStack>
        <VStack flex="1">
          {/* Display image */}
        </VStack>
      </Flex>

      <Divider />

      <Box
        marginTop="32px"
        marginBottom="64px"
        paddingX={["36px", "36px", "100px"]}
        paddingY="36px"
        bgGradient={[
          "linear(to-b, white, cyan.200, purple.200)",
          "linear(to-b, white, white, cyan.200, purple.200)",
        ]}>
        <VStack gap="48px">
          <VStack align="center">
            <Heading size="lg" fontWeight="900" textAlign="center">Fitur Melimpah</Heading>
            <Text color="gray" maxWidth="xl" textAlign="center">
              Fitur - fitur terbaik sudah disediakan untuk menunjang undangan online. Semua fitur tersedia tanpa biaya tambahan!
            </Text>
          </VStack>

          <SimpleGrid columns={[1, 2, 3, 4]} gap="24px">
            {[...Array(10)].map((_, i) => {
              return (
                <Card shadow="xl" _hover={{shadow: "2xl"}} key={i}>
                  <CardHeader>
                    <Heading size="md">Domain suka suka</Heading>
                  </CardHeader>
                  <CardBody color="gray">
                    Buat subdomain anda sendiri sesuka hati, gratis!
                  </CardBody>
                </Card>
              );
            })}
          </SimpleGrid>
        </VStack>
      </Box>

      <Divider />

      <Box
        paddingY="36px"
        paddingX={["36px", "36px", "100px"]}>
        <Heading>Q&A</Heading>

        <VStack align="stretch" marginTop="24px" gap="24px">
          <Card shadow="xl" _hover={{shadow: "2xl"}}>
            <CardHeader>
              <Heading size="md">Berapa harga 1 undangan?</Heading>
            </CardHeader>
            <CardBody color="gray">
              Hanya Rp. 70.000 sudah dapat semua fitur dan tema.
            </CardBody>
          </Card>

          <Card shadow="xl" _hover={{shadow: "2xl"}}>
            <CardHeader>
              <Heading size="md">Metode pembayaran?</Heading>
            </CardHeader>
            <CardBody color="gray">
              Mendukung berbagai macam transfer bank melalui Virtual Account dan E-Wallet di Indonesia.
            </CardBody>
          </Card>

          <Card shadow="xl" _hover={{shadow: "2xl"}}>
            <CardHeader>
              <Heading size="md">Berapa lama undangan jadi?</Heading>
            </CardHeader>
            <CardBody color="gray">
              Undangan dapat diakses langsung setelah klik tombol buat undangan.
            </CardBody>
          </Card>

          <Card shadow="xl" _hover={{shadow: "2xl"}}>
            <CardHeader>
              <Heading size="md">Apakah bisa menambahkan foto, musik, dan video?</Heading>
            </CardHeader>
            <CardBody color="gray">
              Sangat bisa, gratis tanpa biaya tambahan.
            </CardBody>
          </Card>
        </VStack>
      </Box>

      <Box
        color="white"
        background="gray.800"
        paddingY="36px"
        paddingX={["36px", "36px", "100px"]}>

        <VStack gap="12px">
          <Heading>Pagerayu.com</Heading>
          <Text fontSize="0.8rem">Est. 2023</Text>
        </VStack>
      </Box>
    </Box>
  );
}