"use client";

import { Avatar, Box, Flex, SkeletonCircle, SkeletonText, Text, VStack } from "@chakra-ui/react";
import { SidebarMenu } from "@/components/sidebar-menu";
import { BiBookHeart, BiBookOpen, BiCart, BiCheese, BiCog, BiFlag, BiShieldQuarter, BiSolidDashboard, BiTransfer, BiTrash } from "react-icons/bi";
import { AuthError } from "@supabase/supabase-js";
import { useUser } from "@/helpers/auth-helper";
import { Pagerayu } from "@/components/pagerayu";
import Link from "next/link";
import { HorizontalLine } from "@/components/line";

export function Sidebar ( props: { isMobile?: boolean } ) {
  const user = useUser();

  if (user instanceof AuthError) {
    return <Box />;
  }

  const normalUser = !(user?.app_metadata.role == "admin") && !(user?.app_metadata.role == "owner");

  return (
    <Flex
      direction="column"
      overflowX="clip"
      height="100vh"
      width={ props.isMobile ? "100%" : "250px" }>

      { !props.isMobile && <Box
        paddingLeft="12px"
        paddingBottom="24px"
        paddingTop="24px">
        <Pagerayu />
      </Box> }

      { !props.isMobile && <HorizontalLine /> }

      { props.isMobile && <Box height="24px" /> }

      <VStack
        paddingLeft="12px"
        align="start"
        overflowY="scroll"
        flex="1"
        gap="0">

        <SidebarMenu icon={ BiSolidDashboard } path="/dashboard">
          Dashboard
        </SidebarMenu>

        {normalUser && <SidebarMenu icon={ BiBookHeart } path="/invitation">
          Undangan
        </SidebarMenu>}

        <SidebarMenu icon={ BiBookOpen } path="/catalog">
          Katalog
        </SidebarMenu>

        {normalUser && <SidebarMenu icon={ BiCart } path="/checkout">
          Checkout
        </SidebarMenu>}

        {normalUser && <SidebarMenu icon={ BiTransfer } path="/transaction">
          Transaksi
        </SidebarMenu>}

        {normalUser && <SidebarMenu icon={ BiFlag } path="/report">
          Pengaduan
        </SidebarMenu>}

        {user?.app_metadata.role == "seller" && <SidebarMenu icon={ BiTrash } path="/trash">
          Tempat Sampah
        </SidebarMenu>}

        {user?.app_metadata.role == "admin" && <SidebarMenu icon={ BiShieldQuarter } path="/admin">
          Admin
        </SidebarMenu>}

        {user?.app_metadata.role == "owner" && <SidebarMenu icon={ BiCheese } path="/owner">
          Owner
        </SidebarMenu>}

        {user?.app_metadata.role && <SidebarMenu icon={ BiCog } path="/setting">
          Pengaturan
        </SidebarMenu>}

      </VStack>

      <HorizontalLine />

      { ( user && !( user instanceof AuthError ) ) && <Link
        href="/profil">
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
            fontWeight="semibold">{ user.email }</Text>
          <Text
            fontSize="0.6rem">Kompleks percetakan Kanggrasan</Text>
        </VStack>
      </Link> }

      { !( user && !( user instanceof AuthError ) ) && <VStack margin="24px">
        <SkeletonCircle size="48px" />
        <SkeletonText width="100%" noOfLines={ 3 } skeletonHeight={ 2 } />
      </VStack> }

    </Flex>
  );
}
