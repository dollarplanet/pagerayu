"use client";
import {
  Box,
  Flex,
  Badge,
  Drawer,
  useDisclosure,
  DrawerOverlay,
  DrawerContent,
  DrawerCloseButton,
  useBreakpointValue,
  IconButton,
} from "@chakra-ui/react";
import {Sidebar} from "@/components/sidebar";
import {Pagerayu} from "@/components/pagerayu";
import {BiCart, BiCategory} from "react-icons/bi";
import {VerticalLine} from "@/components/line";
import {SessionProvider} from "next-auth/react";
import useBadges from "./use-badges";
import {GetUserDataAction} from "./get-user-data-action";
import Link from "next/link";
import {usePathname} from "next/navigation";

type Props = {
  children: any,
  userData: GetUserDataAction,
}

export function ManagementClientLayout({children, userData}: Props) {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const mobile = useBreakpointValue({
    base: true,
    md: false,
  });
  const badges = useBadges();
  const pathname = usePathname();

  return (
    <SessionProvider>
      <Flex
        overflow="clip"
        height="100vh"
        width="100%"
        flex="1">
        {/* Sidebar */}
        <Box display={["none", "none", "block"]}>
          <Sidebar badges={badges} user={userData} />
        </Box>
        <VerticalLine />
        {/* Body */}
        <Flex
          width="100%"
          direction="column">
          <Flex
            zIndex="50"
            background="white"
            display={["fixed", "fixed", "none"]}
            position="fixed"
            align="center"
            justify="space-between"
            paddingLeft="12px"
            paddingRight="12px"
            direction="row"
            boxShadow="md"
            width="100%"
            height="50px">
            <Pagerayu />
            <div className="flex">
              <div  className={`relative ${pathname === '/in/checkout' ? 'hidden' : 'block'}`}>
                <Link href='/in/checkout'>
                  <IconButton variant="none" aria-label="cart" icon={<BiCart size="1.5rem" />} />
                </Link>
                {(badges.unpaid > 0) && <Badge
                  top="-0.1rem"
                  right="-0.2rem"
                  colorScheme="red"
                  position="absolute"
                  rounded="1rem"
                  variant="solid">
                  {badges.all}
                </Badge>}
              </div>

              <div className="relative">
                <IconButton variant="none" aria-label="menu" icon={<BiCategory size="1.5rem" />} onClick={onOpen} />
                {(badges.all > 0) && <Badge
                  top="-0.1rem"
                  right="-0.2rem"
                  colorScheme="red"
                  position="absolute"
                  rounded="1rem"
                  variant="solid">
                  {badges.all}
                </Badge>}
              </div>

            </div>
          </Flex>
          <Drawer
            onClose={onClose}
            isOpen={(mobile && isOpen) ?? false}>
            <DrawerOverlay />
            <DrawerContent>
              <DrawerCloseButton />
              <Sidebar badges={badges} onClose={onClose} user={userData} isMobile />
            </DrawerContent>
          </Drawer>
          <Box
            overflowY="scroll"
            px="1rem"
            py={{base: "4rem", md: "2rem"}}
            height="100%"
            width="100%"
            flex="1">
            {children}
          </Box>
        </Flex>
      </Flex>
    </SessionProvider>
  );
}
