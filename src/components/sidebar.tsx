"use client";

import {Avatar, Box, Flex, SkeletonCircle, SkeletonText, Text, VStack} from "@chakra-ui/react";
import {SidebarMenu} from "@/components/sidebar-menu";
import {BiBookHeart, BiBookOpen, BiCart, BiCheese, BiCog, BiFlag, BiShieldQuarter, BiSolidDashboard, BiTransfer, BiTrash} from "react-icons/bi";
import {Pagerayu} from "@/components/pagerayu";
import Link from "next/link";
import {HorizontalLine} from "@/components/line";
import {DefaultUser} from "next-auth";

export function Sidebar(props: {isMobile?: boolean, role?: string, user?: Omit<DefaultUser, "id">}) {
  if(!props.role) {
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

        <SidebarMenu icon={BiSolidDashboard} path="/in/dashboard" role={props.role} >
          Dashboard
        </SidebarMenu>

        <SidebarMenu icon={BiBookHeart} path="/in/invitation" role={props.role} >
          Undangan
        </SidebarMenu>

        <SidebarMenu icon={BiBookOpen} path="/in/catalog" role={props.role} >
          Katalog
        </SidebarMenu>

        <SidebarMenu icon={BiCart} path="/in/checkout" role={props.role} >
          Checkout
        </SidebarMenu>

        <SidebarMenu icon={BiTransfer} path="/in/transaction" role={props.role} >
          Transaksi
        </SidebarMenu>

        <SidebarMenu icon={BiFlag} path="/in/report" role={props.role} >
          Pengaduan
        </SidebarMenu>

        <SidebarMenu icon={BiTrash} path="/in/trash" role={props.role} >
          Tempat Sampah
        </SidebarMenu>

        <SidebarMenu icon={BiShieldQuarter} path="/in/admin" role={props.role} >
          Admin
        </SidebarMenu>

        <SidebarMenu icon={BiCheese} path="/in/owner" role={props.role} >
          Owner
        </SidebarMenu>

        <SidebarMenu icon={BiCog} path="/in/setting" role={props.role} >
          Pengaturan
        </SidebarMenu>

      </VStack>

      <HorizontalLine />

      {props.user && <Link
        href="/in/profil">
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

      {props.user && <VStack margin="24px">
        <SkeletonCircle size="48px" />
        <SkeletonText width="100%" noOfLines={3} skeletonHeight={2} />
      </VStack>}

    </Flex>
  );
}
