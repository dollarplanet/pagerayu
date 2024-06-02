import {Center, EditableTextarea, Flex, Text, VStack} from "@chakra-ui/react";
import {InvitationProps} from "../provider/invitation-interface";
import {Inknut_Antiqua, Irish_Grover} from "next/font/google";
import Image from "next/image";
import {TextEdit} from "../provider/editable-control";

const inknut = Inknut_Antiqua({weight: "400", subsets: ["latin"]});
const irish = Irish_Grover({weight: "400", subsets: ["latin"]});

export default function(props: InvitationProps) {
  return (
    <VStack pb="10rem" lineHeight="2rem" w="100%" align="stretch" textAlign="center" className={inknut.className}>
      <Flex transform="rotate(90deg)" alignSelf="center" justify="center" w="50px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-1.png" />
      </Flex>

      <TextEdit {...props} inputHeight="20rem" defaultValue={props.data?.invitationDetail?.openingSentence} tag="place_of_birth" as={EditableTextarea} />

      <Flex m="2rem" alignSelf="center" justify="center" w="60px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-3.png" />
      </Flex>

      <VStack pos="relative" align="stretch" w="100%">
        <Flex pos="absolute" right="-30px" top="300px" m="2rem" alignSelf="center" justify="center" w="70px">
          <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-2.png" />
        </Flex>
        <Flex pos="absolute" left="-30px" top="400px" m="2rem" alignSelf="center" justify="center" w="60px">
          <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-1.png" />
        </Flex>

        <Center alignSelf={"center"} pos="relative" m="2rem">
          <Flex rounded="1000rem" overflow="clip" align="center" justify="center" h="150px" w="150px">
            <Image style={{objectFit: "cover"}} alt="decoration" width={300} height={300} src="/dummy/three.jpg" />
          </Flex>
          <Flex bottom="-30px" left="-30px" pos="absolute" align="center" justify="center" h="150px" w="150px">
            <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-6.png" />
          </Flex>
        </Center>
        <VStack fontWeight="bold" gap="0" align="center">
          <Text fontSize="2rem" className={irish.className}>{props.data?.woman}</Text>
          <TextEdit className={irish.className} {...props} fontWeight="normal" fontSize="1rem" defaultValue="Putri Pertama Dari" tag="woman_from" />
          <TextEdit {...props} defaultValue={props.data?.invitationDetail?.womanFather} tag="woman_father" />
          <TextEdit {...props} defaultValue={props.data?.invitationDetail?.womanMother} tag="woman_mother" />
        </VStack>
        <Text className={irish.className} fontWeight="bold" py="3rem" fontSize="4rem">&</Text>
        <Center alignSelf={"center"} pos="relative" m="2rem">
          <Flex rounded="1000rem" overflow="clip" align="center" justify="center" h="150px" w="150px">
            <Image style={{objectFit: "cover"}} alt="decoration" width={300} height={300} src="/dummy/four.jpg" />
          </Flex>
          <Flex bottom="-30px" left="-30px" pos="absolute" align="center" justify="center" h="150px" w="150px">
            <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-6.png" />
          </Flex>
        </Center>
        <VStack fontWeight="bold" gap="0" align="center">
          <Text fontSize="2rem" className={irish.className}>{props.data?.man}</Text>
          <TextEdit className={irish.className} {...props} fontWeight="normal" fontSize="1rem" defaultValue="Putra Bungsu Dari" tag="man_from" />
          <TextEdit {...props} defaultValue={props.data?.invitationDetail?.manFather} tag="man_father" />
          <TextEdit {...props} defaultValue={props.data?.invitationDetail?.manMother} tag="man_mother" />
        </VStack>
      </VStack>
    </VStack>
  );
}