import {Box, Flex, Spacer, Text, VStack} from "@chakra-ui/react";
import {Inknut_Antiqua, Irish_Grover} from "next/font/google";
import {BiMouse} from "react-icons/bi";

const inknut = Inknut_Antiqua({weight: "400", subsets: ["latin"]});
const irish = Irish_Grover({weight: "400", subsets: ["latin"]});

export default function() {
  return (
    <Box zIndex={{base: 10000, md: 10}} pos="relative" bgImage={"/dummy/one.jpg"} h="100%" bgSize={"cover"} bgPos={"center"}>
      <Box top="0" pos="absolute" h="20vh" w="100%" bgGradient="linear(to-t, #0000, black)" />
      <Box bottom="0" pos="absolute" h="40vh" w="100%" bgGradient="linear(to-b, #fff0, white)" />

      <Flex className={inknut.className} h="100%" p="2em" align="center" direction="column">
        <VStack gap="0" align="center" textAlign="center" color="white" zIndex={10}>
          <Text>The Wedding Of</Text>
          <Text fontSize="2rem" className={irish.className}>Andini & Fuad</Text>
          <Text>06.10.2024</Text>
        </VStack>
        <Spacer />
        <VStack gap="0" align="center" textAlign="center" color="black" zIndex={10}>
          <Text>Kepada Yth.</Text>
          <Text fontSize="1.2rem" fontWeight="bold">Budi Rahmatuloh 12A1</Text>
        </VStack>

        <Flex mb="2rem" zIndex={10} color="black" h="100px" align="center" gap="0.5rem">
          <BiMouse size="1.5rem"/>
          <Text>Scroll</Text>
        </Flex>
      </Flex>
    </Box>
  );
}