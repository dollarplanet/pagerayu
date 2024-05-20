"use client";

import {Box, Flex, IconButton, Spacer} from "@chakra-ui/react";
import {BiBook} from "react-icons/bi";

type Props = {
  children: React.ReactNode;
}

export default function({children}: Props) {
  return (
    <>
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
    </>
  );
}