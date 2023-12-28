"use client";

import { Box, Flex, Button, Drawer, useDisclosure, DrawerOverlay, DrawerContent, DrawerCloseButton, useBreakpointValue } from "@chakra-ui/react";
import { Sidebar } from "@/components/sidebar";
import { Pagerayu } from "@/components/pagerayu";
import { BiMenu } from "react-icons/bi";
import { VerticalLine } from "@/components/line";

type Props = {
  children: any;
}

export default function ManagementLayout ( props: Props ): JSX.Element {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const mobile = useBreakpointValue( {
    base: true,
    md: false,
  } );

  return (
    <Flex
      overflow="clip"
      height="100vh"
      width="100%"
      flex="1">

      {/* Sidebar */ }
      <Box display={ [ "none", "none", "block" ] }>
        <Sidebar />
      </Box>

      <VerticalLine />

      {/* Body */ }
      <Flex
        width="100%"
        direction="column">
        <Flex
          display={ [ "fixed", "fixed", "none" ] }
          align="center"
          justify="space-between"
          paddingLeft="12px"
          paddingRight="12px"
          direction="row"
          boxShadow="md"
          width="100%"
          height="50px">
          <Pagerayu />
          <Button onClick={ onOpen }>
            <BiMenu />
          </Button>
        </Flex>

        <Drawer
          onClose={ onClose }
          isOpen={ ( mobile && isOpen ) ?? false }>
          <DrawerOverlay />
          <DrawerContent>
            <DrawerCloseButton />
            <Sidebar isMobile />
          </DrawerContent>
        </Drawer>

        <Box
          overflow="scroll"
          height="100%"
          padding={ [ "12px", "36px" ] }
          width="100%"
          flex="1">
          { props.children }
        </Box>
      </Flex>
    </Flex>
  );
}
