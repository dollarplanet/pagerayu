"use client";

import { Box, Button, Flex, Spacer, Text, useBoolean } from "@chakra-ui/react";

type Props = {
  children: React.ReactNode;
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
        {children}
      </Box>
    </Flex>
  );
}