import {Avatar, Box, Center, EditableTextarea, Flex, Text, VStack} from "@chakra-ui/react";
import {InvitationProps} from "../provider/invitation-interface";
import {Inknut_Antiqua, Irish_Grover} from "next/font/google";
import Image from "next/image";
import {TextEdit} from "../provider/editable-control";
import {BiExport} from "react-icons/bi";
import Link from "next/link";
import EditableText from "@/components/editable";

const inknut = Inknut_Antiqua({weight: "400", subsets: ["latin"]});
const irish = Irish_Grover({weight: "400", subsets: ["latin"]});

export default function(props: InvitationProps) {
  const detail = props.data?.invitationDetail;

  const Decor1 = () => {
    return (
      <Flex transform="rotate(90deg)" alignSelf="center" justify="center" w="50px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-1.png" />
      </Flex>
    );
  };

  const Decor2 = () => {
    return (
      <Flex m="2rem" alignSelf="center" justify="center" w="60px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-3.png" />
      </Flex>
    );
  };

  const Decor3 = () => {
    return (
      <Flex bottom="-30px" left="-30px" pos="absolute" align="center" justify="center" h="150px" w="150px">
        <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-6.png" />
      </Flex>
    );
  };

  return (
    <VStack lineHeight="2rem" w="100%" align="center" textAlign="center" className={inknut.className}>
      <Decor1 />

      {/* <TextEdit {...props} p="2rem" inputHeight="20rem" defaultValue={detail?.sentence1} tag="sentence1" as={EditableTextarea} /> */}

      <EditableText textarea defaultValue={detail?.sentence1} />

      <Decor2 />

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
          <Decor3 />
        </Center>
        <VStack fontWeight="bold" gap="0" align="center">
          <Text fontSize="2rem" className={irish.className}>{props.data?.woman}</Text>
          <EditableText className={`${irish.className} font-normal text-base`} defaultValue={detail?.title8} />
          <TextEdit {...props} defaultValue={detail?.womanFather} tag="womanFather" />
          <TextEdit {...props} defaultValue={detail?.womanMother} tag="womanFather" />
        </VStack>
        <Text className={irish.className} fontWeight="bold" py="3rem" fontSize="4rem">&</Text>
        <Center alignSelf={"center"} pos="relative" m="2rem">
          <Flex rounded="1000rem" overflow="clip" align="center" justify="center" h="150px" w="150px">
            <Image style={{objectFit: "cover"}} alt="decoration" width={300} height={300} src="/dummy/four.jpg" />
          </Flex>
          <Decor3 />
        </Center>
        <VStack fontWeight="bold" gap="0" align="center">
          <Text fontSize="2rem" className={irish.className}>{props.data?.man}</Text>
          <TextEdit className={irish.className} {...props} fontWeight="normal" fontSize="1rem" defaultValue={detail?.title9} tag="title9" />
          <TextEdit {...props} defaultValue={detail?.manFather} tag="manFather" />
          <TextEdit {...props} defaultValue={detail?.manMother} tag="manMother" />
        </VStack>
      </VStack>

      <Decor1 />

      <VStack align="stretch" m="2rem" gap="2rem">
        <TextEdit className={irish.className} {...props} fontSize="2rem" defaultValue={detail?.title3} tag="title3" />
        <Box pos="relative" h="300px" bgColor="gray.200" rounded="lg">
          <VStack gap="0" w="100%" pos="absolute" bottom="10px" align="center">
            <Text className={irish.className}>Persekolahan</Text>
            <Text>Awal pertemuan bersemi cinta</Text>
          </VStack>
        </Box>
        <TextEdit my="2rem" {...props} inputHeight="20rem" defaultValue={detail?.sentence2} tag="sentence2" as={EditableTextarea} />
        <Box h="300px" bgColor="gray.200" rounded="lg" />
      </VStack>

      <Decor2 />

      <VStack align="stretch" m="2rem" gap="2rem">
        <TextEdit className={irish.className} {...props} fontSize="2rem" defaultValue="Save The Date" tag="sentence1" />
        <Box pos="relative" w="100%" border="1px solid gray" py="2rem" px="1rem" lineHeight="1.2rem" rounded="lg">
          <VStack gap="0" align="start" textAlign="start" fontSize="1rem">
            <TextEdit p="0" className={irish.className} {...props} defaultValue={detail?.title4} tag="title4" />
            <TextEdit {...props} defaultValue={detail?.receptionDate} tag="receptionDate" />
            <TextEdit {...props} defaultValue={detail?.receptionTime} tag="receptionTime" />
            <TextEdit {...props} defaultValue={detail?.receptionAddress} tag="receptionAddress" />
          </VStack>

          <VStack pt="2rem" gap="0" align="end" textAlign="end" fontSize="1rem">
            <TextEdit p="0" className={irish.className} {...props} defaultValue={detail?.title5} tag="title5" />
            <TextEdit {...props} defaultValue={detail?.contractDate} tag="contractDate" />
            <TextEdit {...props} defaultValue={detail?.contractTime} tag="contractTime" />
            <TextEdit {...props} defaultValue={detail?.contractAddress} tag="contractAddress" />
          </VStack>

          <Flex top="-60px" right="-30px" pos="absolute" align="center" justify="center" w="100px">
            <Image style={{objectFit: "contain"}} alt="decoration" width={300} height={300} src="/templates/aurora/asset-4.png" />
          </Flex>

          <Decor3 />
        </Box>
      </VStack>

      <Decor2 />

      <VStack align="stretch" m="2rem" mb="0" gap="2rem">
        <TextEdit className={irish.className} {...props} fontSize="2rem" defaultValue={detail?.title6} tag="title6" />

        <Box h="50px" bgColor="gray.200" rounded="lg" />
        <Box h="50px" bgColor="gray.200" rounded="lg" />

        <TextEdit {...props} p="2rem" inputHeight="20rem" defaultValue={detail?.sentence3} tag="sentence3" as={EditableTextarea} />
        <TextEdit {...props} p="2rem" inputHeight="20rem" defaultValue={detail?.sentence5} tag="sentence5" as={EditableTextarea} />
      </VStack>

      <Decor1 />

      <VStack align="stretch" m="2rem">
        <TextEdit className={irish.className} {...props} fontSize="2rem" defaultValue={detail?.title7} tag="title7" />

        <VStack mt="2rem" align="start">
          <Text>Nama</Text>
          <Box w="100%" h="50px" bgColor="gray.200" rounded="lg" maxW="200px" />
        </VStack>
        <VStack align="start">
          <Text>Ucapan</Text>
          <Box w="100%" h="200px" bgColor="gray.200" rounded="lg" />
        </VStack>
        <Box mt="1rem" alignSelf="end" h="50px" w="100%" bgColor="gray.200" rounded="lg" maxW="150px" />
      </VStack>

      <VStack gap="2rem" align="stretch" m="2rem" textAlign="start" lineHeight="1rem">
        <Flex gap="1rem">
          <Avatar name="Ajeng" />
          <VStack align="start" flex="1">
            <Text fontWeight="bold">Ajeng</Text>
            <Text>Selamat menempuh hidup baru</Text>
          </VStack>
        </Flex>
        <Flex gap="1rem">
          <Avatar name="Slamet" />
          <VStack align="start" flex="1">
            <Text fontWeight="bold">Slamet</Text>
            <Text>Semoga selamat sampai nanti</Text>
          </VStack>
        </Flex>
        <Flex gap="1rem">
          <Avatar name="Melia" />
          <VStack align="start" flex="1">
            <Text fontWeight="bold">Melia</Text>
            <Text>Samawa ya...</Text>
          </VStack>
        </Flex>
      </VStack>

      <Decor2 />

      <Box fontSize="0.150px" lineHeight="1rem" bgColor="gray.200" w="100%" p="1rem" pb={{base: "5rem", md: "1rem"}}>
        <Link prefetch={false} href="/seller/adfsd">
          <Text>Dibuat Oleh</Text>
          <Flex justify="center" align="center" gap="0.2rem">
            <Text fontWeight="bold">Percetakan Makmur Abadi</Text>
            <BiExport size="1rem" />
          </Flex>
        </Link>
      </Box>
    </VStack>
  );
}