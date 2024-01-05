"use client";

import {Avatar, Box, Flex, SkeletonCircle, SkeletonText, Text, VStack} from "@chakra-ui/react";
import {SidebarMenu} from "@/components/sidebar-menu";
import {BiBookHeart, BiBookOpen, BiCart, BiCheese, BiCog, BiFlag, BiShieldQuarter, BiSolidDashboard, BiTransfer, BiTrash} from "react-icons/bi";
import {AuthError} from "@supabase/supabase-js";
import {Pagerayu} from "@/components/pagerayu";
import Link from "next/link";
import {HorizontalLine} from "@/components/line";

export function Sidebar(props: {isMobile?: boolean, user: any}) {
  if(props.user instanceof AuthError) {
    return <Box />;
  }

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

      {!props.isMobile && <HorizontalLine />}

      {props.isMobile && <Box height="24px" />}

      <VStack
        paddingLeft="12px"
        align="start"
        overflowY="scroll"
        flex="1"
        gap="0">

        <SidebarMenu icon={BiSolidDashboard} path="/dashboard" role={props.user.app_metadata.role} >
          Dashboard
        </SidebarMenu>

        <SidebarMenu icon={BiBookHeart} path="/invitation" role={props.user.app_metadata.role} >
          Undangan
        </SidebarMenu>

        <SidebarMenu icon={BiBookOpen} path="/catalog" role={props.user.app_metadata.role} >
          Katalog
        </SidebarMenu>

        <SidebarMenu icon={BiCart} path="/checkout" role={props.user.app_metadata.role} >
          Checkout
        </SidebarMenu>

        <SidebarMenu icon={BiTransfer} path="/transaction" role={props.user.app_metadata.role} >
          Transaksi
        </SidebarMenu>

        <SidebarMenu icon={BiFlag} path="/report" role={props.user.app_metadata.role} >
          Pengaduan
        </SidebarMenu>

        <SidebarMenu icon={BiTrash} path="/trash" role={props.user.app_metadata.role} >
          Tempat Sampah
        </SidebarMenu>

        <SidebarMenu icon={BiShieldQuarter} path="/admin" role={props.user.app_metadata.role} >
          Admin
        </SidebarMenu>

        <SidebarMenu icon={BiCheese} path="/owner" role={props.user.app_metadata.role} >
          Owner
        </SidebarMenu>

        <SidebarMenu icon={BiCog} path="/setting" role={props.user.app_metadata.role} >
          Pengaturan
        </SidebarMenu>

      </VStack>

      <HorizontalLine />

      {(props.user && !(props.user instanceof AuthError)) && <Link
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
            fontWeight="semibold">{props.user.email}</Text>
          <Text
            fontSize="0.6rem">Kompleks percetakan Kanggrasan</Text>
        </VStack>
      </Link>}

      {!(props.user && !(props.user instanceof AuthError)) && <VStack margin="24px">
        <SkeletonCircle size="48px" />
        <SkeletonText width="100%" noOfLines={3} skeletonHeight={2} />
      </VStack>}

    </Flex>
  );
}
