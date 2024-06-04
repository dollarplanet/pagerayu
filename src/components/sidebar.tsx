"use client";
import {Avatar, Box, Flex, HStack, Text, VStack} from "@chakra-ui/react";
import {SidebarMenu} from "@/components/sidebar-menu";
import {
  BiBookHeart,
  BiBookOpen,
  BiCart,
  BiCheese,
  BiCog,
  BiFlag,
  BiShieldQuarter,
  BiTransfer,
  BiTrash,
} from "react-icons/bi";
import {Pagerayu} from "@/components/pagerayu";
import Link from "next/link";
import {HorizontalLine} from "@/components/line";
import {getBadge} from "@/app/in/get-badge-action";
import {usePathname} from "next/navigation";
import {GetUserDataAction} from "@/app/in/get-user-data-action";

type Props = {
  onClose?: () => void,
  isMobile?: boolean,
  user: GetUserDataAction,
  badges: Awaited<ReturnType<typeof getBadge>>,
};

export function Sidebar(props: Props) {
  const pathname = usePathname();

  if(!props.user.role) {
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

        <SidebarMenu onClick={props.onClose} icon={BiBookHeart} path="/in/invitation" role={props.user.role} >
          Undangan
        </SidebarMenu>

        <Link replace={pathname == "/in/invitation"} href="/katalog" style={{width: "100%"}}>
          <HStack
            onClick={props.onClose}
            padding="8px"
            fontWeight="semibold"
            textColor="gray.600"
            width="100%"
            _hover={{
              bgColor: "gray.100",
            }}>
            <BiBookOpen size="18px" />
            <Text>
              Katalog
            </Text>
          </HStack>
        </Link>

        <SidebarMenu badge={props.badges?.unpaid} onClick={props.onClose} icon={BiCart} path="/in/checkout" role={props.user.role} >
          Checkout
        </SidebarMenu>

        <SidebarMenu badge={props.badges?.invoice} onClick={props.onClose} icon={BiTransfer} path="/in/transaction" role={props.user.role} >
          Transaksi
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiFlag} path="/in/report" role={props.user.role} >
          Pengaduan
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiTrash} path="/in/trash" role={props.user.role} >
          Tempat Sampah
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiShieldQuarter} path="/in/admin" role={props.user.role} >
          Admin
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiCheese} path="/in/owner" role={props.user.role} >
          Owner
        </SidebarMenu>

        <SidebarMenu onClick={props.onClose} icon={BiCog} path="/in/setting" role={props.user.role} >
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
          <Avatar src={props.user.image ?? undefined} name={props.user.name ?? undefined}/>
          <Text
            fontSize="0.8rem"
            fontWeight="bold">{props.user.name}</Text>
          <Text
            fontSize="0.6rem"
            fontWeight="semibold">{props.user.email}</Text>
          <Text
            fontSize="0.6rem">{props.user.address ?? "Alamat tidak tersedia"}</Text>
        </VStack>
      </Link>}

    </Flex>
  );
}
