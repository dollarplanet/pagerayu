import {indonesianFormatShort} from "@/helpers/date-formatter";
import {money} from "@/helpers/utils";
import {
  Accordion,
  Text,
  AccordionButton,
  AccordionIcon,
  AccordionItem,
  AccordionPanel,
  Box,
  Flex,
  Heading,
  VStack,
  useToast,
  Center,
  Spinner,
} from "@chakra-ui/react";
import getTransactionDataAction, {GetTransactionAction} from "./get-transaction-data-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";

type Props = {
  data: GetTransactionAction["success"],
  done?: boolean,
  cursor?: number,
  query?: string,
}

export default function(props: Props) {
  const [data, setData] = useState(props.data ?? []);
  const toast = useToast();
  const [isDone, setIsDone] = useState(props.done ?? true);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    const res = await getTransactionDataAction({
      cursor: props.cursor ?? 0,
      query: props.query,
    });

    if(res.error) {
      toast({
        description: res.error,
        status: "error",
      });
    }

    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.success ?? [])];
    });
  }

  useEffect(() => {
    if(loaderShowed) {
      getData();
    }
  }, [loaderShowed]);

  return (
    <>
      <Accordion mt="1rem">
        {data.map(val => (
          <AccordionItem key={val.id}>
            <AccordionButton>
              <Flex w="100%">
                <VStack align="start" gap="0" flex="1">
                  <Heading size="xs">
                    {val.externalId}
                  </Heading>
                  <Text fontSize="x-small" fontWeight="bold" color="gray">{indonesianFormatShort(val.paidAt as any)}</Text>
                  <Text>{money(val.price ?? 0)}</Text>
                </VStack>
                <AccordionIcon />
              </Flex>
            </AccordionButton>
            <AccordionPanel maxW="lg" pos="relative">
              <Box zIndex={10} transform="rotate(-30deg)" opacity="0.3" rounded="md" pos="absolute" top="30px" left="8rem" p="5px" border="2px solid green">
                <Text fontSize="x-large" color="green" fontWeight="bold">LUNAS</Text>
              </Box>
              <Flex justify="space-between">
                <VStack gap="0" textAlign="start" align="start">
                  <Text fontSize="x-small">Metode</Text>
                  <Heading size="xs">{val.channel}</Heading>
                </VStack>
                <VStack gap="0" textAlign="end" align="end">
                  <Text fontSize="x-small">Tanggal</Text>
                  <Heading size="xs">{indonesianFormatShort(val.paidAt as any)}</Heading>
                </VStack>
              </Flex>
              <VStack mt="1rem" gap="0" textAlign="start" align="start">
                <Text fontWeight="bold" fontSize="x-small">Undangan :</Text>
                <VStack mt="10px" fontSize="x-small" w="100%" align="stretch">
                  {(val.items as any[])?.map((item, indx) => (
                    <Flex key={indx} justify="space-between">
                      <Text flex="1">{item.name}</Text>
                      <Text>{money(item.price ?? 0)}</Text>
                    </Flex>
                  ))}
                </VStack>
              </VStack>
            </AccordionPanel>
          </AccordionItem>
        ))}
      </Accordion>

      <Flex paddingY="40px" width="100%" justify="center">
        {!isDone && <Center ref={ref}>
          <Spinner />
        </Center>}
      </Flex>
    </>
  );
}