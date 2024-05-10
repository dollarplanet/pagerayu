"use client";

import {GoogleLogo} from "@/components/google-logo";
import {
  Avatar,
  AvatarGroup,
  Box,
  Button,
  Divider,
  Flex,
  HStack,
  Heading,
  SimpleGrid,
  Stack,
  Text,
  VStack,
} from "@chakra-ui/react";
import {signIn} from "next-auth/react";
import {BiCategoryAlt, BiChevronsLeft, BiChevronsRight} from "react-icons/bi";
import {motion} from "framer-motion";
import {FeatureCard} from "@/components/feature-card";
import {Pagerayu} from "@/components/pagerayu";
import Link from "next/link";

export default function() {
  return (
    <Box>
      <Flex
        padding={["36px", "36px", "100px"]}
        direction={["column", "column", "row"]}>
        <VStack gap="32px" align="start" flex="1">
          <Pagerayu />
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
          <Stack align="center" direction={["column", "column", "row"]}>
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
                onClick={() => signIn("google", {callbackUrl: "/in/dashboard"})}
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

            <Link href="/katalog">
              <Button
                leftIcon={<BiCategoryAlt />}>Lihat Katalog</Button>
            </Link>
          </Stack>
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
            <FeatureCard title="Domain Bebas">
              Buat subdomain anda sendiri sesuka hati, gratis!
            </FeatureCard>
            <FeatureCard title="Kalimat Custom">
              Anda dapat mengubah semua teks dalam undangan
            </FeatureCard>
            <FeatureCard title="Media Lengkap">
              Dapat menggunakan foto, musik, dan video
            </FeatureCard>
            <FeatureCard title="Tema Eksklusif">
              Tersedia berbagai tema unik dan siap pakai
            </FeatureCard>
            <FeatureCard title="Story">
              Tambahkan cerita perjalanan hubungan bahagia anda
            </FeatureCard>
            <FeatureCard title="Lokasi GPS">
              Pandu tamu anda dengan denah lokasi yang presisi
            </FeatureCard>
            <FeatureCard title="Hadiah Online">
              Beritahu tamu anda informasi pengiriman hadiah online ke rekening anda
            </FeatureCard>
            <FeatureCard title="Hitung Mundur">
              Ingatkan tamu anda tanggal dan waktu acaranya
            </FeatureCard>
          </SimpleGrid>
        </VStack>
      </Box>

      <Divider />

      <Box
        paddingY="36px"
        paddingX={["36px", "36px", "100px"]}>
        <Heading>Q&A</Heading>

        <VStack align="stretch" marginTop="24px" gap="24px">
          <FeatureCard title="Berapa harga 1 undangan">
            Hanya Rp. 70.000 sudah dapat semua fitur dan tema.
          </FeatureCard>

          <FeatureCard title="Metode pembayaran">
            Mendukung berbagai macam transfer bank melalui Virtual Account dan E-Wallet di Indonesia.
          </FeatureCard>

          <FeatureCard title="Berapa lama undangan jadi">
            Undangan dapat diakses langsung setelah klik tombol buat undangan.
          </FeatureCard>

          <FeatureCard title="Apakah bisa menambahkan foto, musik, dan video">
            Sangat bisa, gratis tanpa biaya tambahan.
          </FeatureCard>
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