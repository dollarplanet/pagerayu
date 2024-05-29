"use client";

import { Box, Flex, IconButton, Spacer, Text } from "@chakra-ui/react";
import {useInView} from "framer-motion";
import {useEffect, useRef, useState} from "react";
import {BiBook} from "react-icons/bi";

type Props = {
  children: React.ReactNode;
}

export default function({children}: Props) {
  const coverRef = useRef(undefined);
  const [coverShown, setCoverShown] = useState(true);
  const coverInView = useInView(coverRef as any);

  useEffect(() => setCoverShown(coverInView), [coverInView]);

  const Cover = () => {
    return (
      <Flex align="center" direction="column" h="100%" p="2rem">
        <Text>SAMPUL</Text>
        <Spacer />
        <Text>TEST</Text>
      </Flex>
    );
  };

  return (
    <Flex h="100vh">
      <Box display={{base: "none", md: "block"}} w={{base: "100%", md: undefined}} bgColor="red" h="100%" flex="1">
        <Cover />
      </Box>

      <Box scrollBehavior="auto" bgColor="white" h="100%" w={{base: "100%", md: "500px"}} overflowX="clip" overflowY="scroll" scrollSnapType={coverShown ? "y mandatory" : undefined}>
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

        <Box display={{base: "block", md: "none"}} ref={coverRef as any} scrollSnapAlign="start" bgColor="red" h="100%" flex="1">
          <Flex align="center" direction="column" h="100%" p="2rem">
            <Cover />
          </Flex>
        </Box>

        <Box scrollSnapAlign="start">{children}</Box>
      </Box>
    </Flex>
  );
}