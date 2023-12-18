"use client";

import {Avatar, Box, Button, Flex, Text, Spacer, VStack, HStack} from "@chakra-ui/react";
import {BiSolidBell} from "react-icons/bi";

type Props = {
  children: any;
}

export default function ManagementLayout(props: Props): JSX.Element {
  return (
    <VStack
      height="100vh"
      width="100%">

      {/* Header */}
      <Flex
        align="center"
        paddingLeft={["12px", "36px"]}
        paddingRight={["12px", "36px"]}
        boxShadow="sm"
        width="100%"
        height="55px">

        <HStack
          gap="0"
          align="end">
          <Text
            fontSize="20px"
            fontWeight="bold">Pagerayu</Text>
          <Text
            marginBottom="4px"
            fontSize="10px">.com</Text>
        </HStack>

        <Spacer />

        <Button
          bgColor="white">
          <BiSolidBell size="20px" />
        </Button>

        <Button
          bgColor="white">
          <Avatar
            size="sm"
            name='Dan Abrahmov'
            src='https://bit.ly/dan-abramov' />
        </Button>

      </Flex>

      <Flex
        overflow="clip"
        height="100vh"
        width="100%"
        flex="1">

        {/* Sidebar */}
        <Flex
          direction="column"
          overflowY="scroll"
          overflowX="clip"
          padding="12px"
          height="100vh"
          width="200px">

          <VStack
            align="start"
            fontWeight="semibold"
            fontSize="14px">
            <Box
              width="100%"
              padding="8px"
              _hover={{
                bgColor: "gray.100",
              }}>
              Admin
            </Box>
            <Box
              width="100%"
              padding="8px"
              _hover={{
                bgColor: "gray.100",
              }}>
              Seller
            </Box>
          </VStack>

        </Flex>

        {/* Body */}
        <Box
          overflow="scroll"
          height="100vh"
          padding={["12px", "36px"]}
          width="100%"
          flex="1">
          {props.children}

          <Box bgColor="red" margin="10px" height="100px" width="100%" />
          <Box bgColor="red" margin="10px" height="100px" width="100%" />
          <Box bgColor="red" margin="10px" height="100px" width="100%" />
          <Box bgColor="red" margin="10px" height="100px" width="100%" />
          <Box bgColor="red" margin="10px" height="100px" width="100%" />
          <Box bgColor="red" margin="10px" height="100px" width="100%" />
          <Box bgColor="red" margin="10px" height="100px" width="100%" />
        </Box>
      </Flex>

    </VStack>
  );
}
