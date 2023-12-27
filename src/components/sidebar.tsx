"use client";

import {Avatar, Box, Divider, Flex, Link, SkeletonCircle, SkeletonText, Text, VStack} from "@chakra-ui/react";
import {SidebarMenu} from "@/components/sidebar-menu";
import {BiBookHeart, BiBookOpen, BiCart, BiCheese, BiCog, BiFlag, BiShieldQuarter, BiSolidDashboard, BiTransfer, BiTrash} from "react-icons/bi";
import {AuthError} from "@supabase/supabase-js";
import {useUser} from "@/helpers/auth-helper";
import {Pagerayu} from "@/components/pagerayu";

export function Sidebar(props: {isMobile?: boolean}) {
  const user = useUser();

  return (
    <Flex
      direction="column"
      overflowX="clip"
      height="100vh"
      width={props.isMobile ? "100%" : "250px"}>

      {!props.isMobile && <Box
        paddingLeft="12px"
        paddingBottom="24px"
        paddingTop="24px">
        <Pagerayu />
      </Box>}

      {!props.isMobile && <Divider />}

      {props.isMobile && <Box height="24px" />}

      <VStack
        paddingLeft="12px"
        align="start"
        overflowY="scroll"
        flex="1"
        gap="0">

        <SidebarMenu icon={BiSolidDashboard}>
          Dashboard
        </SidebarMenu>

        <SidebarMenu icon={BiBookHeart} selected>
          Undangan
        </SidebarMenu>

        <SidebarMenu icon={BiBookOpen}>
          Katalog
        </SidebarMenu>

        <SidebarMenu icon={BiCart}>
          Checkout
        </SidebarMenu>

        <SidebarMenu icon={BiTransfer}>
          Transaksi
        </SidebarMenu>

        <SidebarMenu icon={BiFlag}>
          Pengaduan
        </SidebarMenu>

        <SidebarMenu icon={BiTrash}>
          Tempat Sampah
        </SidebarMenu>

        <SidebarMenu icon={BiShieldQuarter}>
          Admin
        </SidebarMenu>

        <SidebarMenu icon={BiCheese}>
          Owner
        </SidebarMenu>

        <SidebarMenu icon={BiCog}>
          Pengaturan
        </SidebarMenu>

      </VStack>

      <Divider />

      {(user && !(user instanceof AuthError)) && <Link
        href="/profil"
        _hover={{
          textDecoration: "none",
        }}>
        <VStack
          textAlign="center"
          gap="0px"
          margin="24px">
          <Avatar />
          <Text
            fontSize="0.8rem"
            fontWeight="bold">Intra Warna Maju Persada</Text>
          <Text
            fontSize="0.6rem"
            fontWeight="semibold">{user.email}</Text>
          <Text
            fontSize="0.6rem">Kompleks percetakan Kanggrasan</Text>
        </VStack>
      </Link>}

      {!(user && !(user instanceof AuthError)) && <VStack margin="24px">
        <SkeletonCircle size="48px" />
        <SkeletonText width="100%" noOfLines={3} skeletonHeight={2} />
      </VStack>}

    </Flex>
  );
}
