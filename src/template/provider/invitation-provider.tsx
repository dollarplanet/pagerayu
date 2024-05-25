"use client";

import {Box, Button, Flex, IconButton, Spacer, Text, useBoolean} from "@chakra-ui/react";
import {BiBook} from "react-icons/bi";
import {InvitationProps} from "./invitation-interface";

type Props = {
  children: React.ReactElement<InvitationProps>;
}

export default function({children}: Props) {
  const [open, {toggle}] = useBoolean(false);

  return (
    <Flex h="100vh">
      <Box transition={{base: "all 1s ease", md: "undefined"}} zIndex={{base: 1000, md: 0}} pos={{base: "fixed", md: "relative"}} top={{base: open ? "-1000px" : 0, md: 0}} w={{base: "100%", md: undefined}} bgColor="red" h="100%" flex="1">
        <Flex align="center" direction="column" h="100%" p="2rem">
          <Text>SAMPUL</Text>
          <Spacer />
          <Button display={{base: "block", md: "none"}} onClick={toggle}>Buka</Button>
        </Flex>
      </Box>

      <Box bgColor="blue" h="100%" w={{base: "100%", md: "500px"}} overflowX="clip" overflowY="scroll">
        <Flex align="center" direction={{base: "row", md: "column"}} pos="fixed" bottom={{base: 0, md: undefined}} right={{base: 0, md: "500px"}} p="10px" w={{base: "100%", md: "65px"}} h={{base: "65px", md: "100vh"}}>
          <Box rounded="1000px" bgColor="chocolate" p="5px">
            <IconButton variant="ghost" rounded="1000px" size="sm" aria-label="books" icon={<BiBook />} />
          </Box>

          <Spacer />

          <Flex direction={{base: "row", md: "column"}} rounded="1000px" gap="0px" bgColor="chocolate" p="5px">
            <IconButton variant="ghost" rounded="1000px" size="sm" aria-label="books" icon={<BiBook />} />
            <IconButton variant="ghost" rounded="1000px" size="sm" aria-label="books" icon={<BiBook />} />
            <IconButton variant="ghost" rounded="1000px" size="sm" aria-label="books" icon={<BiBook />} />
            <IconButton variant="ghost" rounded="1000px" size="sm" aria-label="books" icon={<BiBook />} />
            <IconButton variant="ghost" rounded="1000px" size="sm" aria-label="books" icon={<BiBook />} />
          </Flex>
        </Flex>

        {children}
      </Box>
    </Flex>
  );
}