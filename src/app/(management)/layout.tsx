"use client";

import {Box, Flex, Button, Drawer, useDisclosure, DrawerOverlay, DrawerContent, DrawerCloseButton, useBreakpointValue} from "@chakra-ui/react";
import {Sidebar} from "@/components/sidebar";
import {Pagerayu} from "@/components/pagerayu";
import {BiMenu} from "react-icons/bi";
import {VerticalLine} from "@/components/line";
import {useUser} from "@/helpers/auth-helper";
import {AuthError} from "@supabase/supabase-js";
import {redirect, usePathname, useRouter} from "next/navigation";
import {useEffect} from "react";
import {accessLibrary} from "@/helpers/utils";

type Props = {
  children: any;
}

export default function ManagementLayout(props: Props) {
  const {isOpen, onOpen, onClose} = useDisclosure();
  const user = useUser();
  const router = useRouter();
  const pathname = usePathname();
  const mobile = useBreakpointValue({
    base: true,
    md: false,
  });

  useEffect(() => {
    onClose();

    if(!user || (user instanceof AuthError) || !user.app_metadata.role) {
      return;
    }

    const access = accessLibrary.get("/" + pathname.split("/")[1]);

    if(!access?.includes(user.app_metadata.role)) {
      router.replace("/denied");
    }

  }, [pathname, user]);

  if(user instanceof AuthError) {
    return redirect("/signin");
  }

  if(!user || !user?.app_metadata.role) {
    return null;
  }

  return (
    <Flex
      overflow="clip"
      height="100vh"
      width="100%"
      flex="1">

      {/* Sidebar */}
      <Box display={["none", "none", "block"]}>
        <Sidebar user={user} />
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
          <Button onClick={onOpen}>
            <BiMenu />
          </Button>
        </Flex>

        <Drawer
          onClose={onClose}
          isOpen={(mobile && isOpen) ?? false}>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerCloseButton />
            <Sidebar user={user} isMobile />
          </DrawerContent>
        </Drawer>

        <Box
          overflow="scroll"
          height="100%"
          padding={["12px", "36px"]}
          width="100%"
          flex="1">
          {accessLibrary.get(pathname)?.includes(user.app_metadata.role) && props.children}
        </Box>
      </Flex>
    </Flex>
  );
}
