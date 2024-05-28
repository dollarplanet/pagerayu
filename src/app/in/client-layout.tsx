"use client";

import {Box, Flex, Button, Badge, Drawer, useDisclosure, DrawerOverlay, DrawerContent, DrawerCloseButton, useBreakpointValue} from "@chakra-ui/react";
import {Sidebar} from "@/components/sidebar";
import {Pagerayu} from "@/components/pagerayu";
import {BiMenu} from "react-icons/bi";
import {VerticalLine} from "@/components/line";
import {SessionProvider} from "next-auth/react";
import currentSession from "@/current-session";
import useBadges from "./use-badges";

type Props = {
  children: any,
  session: Awaited<ReturnType<typeof currentSession>>,
}

export function ManagementClientLayout({children, session}: Props) {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const mobile = useBreakpointValue({
    base: true,
    md: false,
  });
  const badges = useBadges();

  return (
    <SessionProvider>
      <Flex
        overflow="clip"
        height="100vh"
        width="100%"
        flex="1">
        {/* Sidebar */}
        <Box display={["none", "none", "block"]}>
          <Sidebar badges={badges} role={session?.role} user={session?.user} />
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
            <Box position="relative">
              <Button onClick={onOpen}>
                <BiMenu />
              </Button>

              {(badges.all > 0) && <Badge
                top="-0.1rem"
                right="-0.2rem"
                colorScheme="red"
                position="absolute"
                rounded="1rem"
                variant="solid">
                {badges.all}
              </Badge>}
            </Box>
          </Flex>
          <Drawer
            onClose={onClose}
            isOpen={(mobile && isOpen) ?? false}>
            <DrawerOverlay />
            <DrawerContent>
              <DrawerCloseButton />
              <Sidebar badges={badges} onClose={onClose} role={session?.role} user={session?.user} isMobile />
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
