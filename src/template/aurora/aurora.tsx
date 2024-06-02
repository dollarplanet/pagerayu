import {
  Box,
  Center,
  Editable,
  EditablePreview,
  EditableTextarea,
  Flex,
  FormControl,
  FormErrorMessage,
  Input,
  VStack,
} from "@chakra-ui/react";
import {InvitationProps} from "../provider/invitation-interface";
import {EditableControl} from "../provider/editable-control";
import {Inknut_Antiqua} from "next/font/google";
import Image from "next/image";

const inknut = Inknut_Antiqua({weight: "400", subsets: ["latin"]});

export default function({content, forms}: InvitationProps) {
  return (
    <VStack lineHeight="2rem" w="100%" align="stretch" textAlign="center" className={inknut.className}>
      <Flex transform="rotate(90deg)" alignSelf="center" justify="center" w="50px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-1.png" />
      </Flex>

      <Editable px="2rem" isPreviewFocusable={false} defaultValue={content?.invitationDetail?.openingSentence}>
        <Box pos="relative">
          <EditablePreview />
          {forms && <FormControl isInvalid={forms.formState.errors["place_of_birth"] != undefined}>
            <Input {...forms.register("place_of_birth")} as={EditableTextarea} height="10rem" />
            <FormErrorMessage>{forms.formState.errors["place_of_birth"]?.message as any}</FormErrorMessage>
          </FormControl>}
          {forms && <EditableControl />}
        </Box>
      </Editable>

      <Flex m="2rem" alignSelf="center" justify="center" w="60px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-3.png" />
      </Flex>

      <Center alignSelf={"center"} pos="relative" m="2rem">
        <Flex rounded="1000rem" overflow="clip" align="center" justify="center" h="150px" w="150px">
          <Image style={{objectFit: "cover"}} alt="decoration" width={300} height={300} src="/dummy/three.jpg" />
        </Flex>
        <Flex bottom="-30px" left="-30px" pos="absolute" align="center" justify="center" h="150px" w="150px">
          <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-6.png" />
        </Flex>
      </Center>
    </VStack>
  );
}