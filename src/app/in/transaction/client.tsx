"use client";
import {
  Box,
  Button,
  Card,
  CardBody,
  Flex,
  FormControl,
  FormErrorMessage,
  Heading,
  HStack,
  Input,
  InputGroup,
  InputRightElement,
  Text,
  useBoolean,
  VStack,
} from "@chakra-ui/react";
import {money} from "@/helpers/utils";
import Link from "next/link";
import {doubleNumber, indonesianFormatShort} from "@/helpers/date-formatter";
import {useTimer} from "react-timer-hook";
import {BiHelpCircle, BiSearch} from "react-icons/bi";
import {useForm} from "react-hook-form";
import DataView from "./data-view";
import {GetTransactionAction} from "./get-transaction-data-action";
import {useRouter} from "next/navigation";
import {useEffect} from "react";
import {EmptyData} from "@/components/empty-data";

type Props = {
  query?: string;
}

export default function(props: GetTransactionAction & Props) {
  const {register, handleSubmit, formState: {errors}, reset} = useForm();
  const router = useRouter();
  const [isLoading, {on, off}] = useBoolean(false);

  const onSearch = ({query}: {query?: string}) => {
    on();
    if(query) {
      router.push(`/in/transaction?query=${query}`);
    } else {
      router.push("/in/transaction");
    }
  };

  useEffect(() => {
    off();
    reset({query: props.query});
  }, [props.query]);

  const Countdown = (props: {expiryTimestamp: Date}) => {
    const {hours, minutes, seconds} = useTimer({
      expiryTimestamp: props.expiryTimestamp,
    });

    return (
      <Box>
        <HStack color="gray" fontSize="x-large" fontWeight="bold">
          <Text>{doubleNumber(hours)}</Text>
          <Text>:</Text>
          <Text>{doubleNumber(minutes)}</Text>
          <Text>:</Text>
          <Text color="gray.600">{doubleNumber(seconds)}</Text>
        </HStack>
      </Box>
    );
  };

  return (
    <Box pb="40px">
      <Heading>Transaksi</Heading>

      <VStack gap="2rem" align="stretch" mt="1rem">
        {props.pending && <Box>
          <Text my="1rem">
            Anda memiliki 1 transaksi tertunda, transaksi akan dibatalkan otomatis jika waktu habis atau anda membuat transaksi lainnya.
          </Text>
          <Heading size="md">
            Transaksi tertunda
          </Heading>
          <Card as={Link} href={props.pending?.url ?? "/"} maxW="md" mt="1rem" variant="outline">
            <CardBody>
              <Box rounded="2rem" h="5px" w="100%" mb="2rem" bgImage="linear-gradient(to right, teal, #87CEEB, teal)" bgPos="bottom" bgSize="30px 5px" bgRepeat="repeat-x" />
              <Heading size="md">
                {props.pending?.externalId}
              </Heading>
              <Text>{money(props.pending?.price ?? 0)}</Text>
              <Text color="blue.600" mt="1rem" fontWeight="medium" fontSize="x-small">Bayar Sebelum</Text>
              <Text>{indonesianFormatShort(props.pending?.expiredAt as any)}</Text>
              <Text mt="1rem" fontWeight="medium" fontSize="x-small">Waktu Tersisa</Text>
              <Countdown expiryTimestamp={new Date((props.pending?.expiredAt ?? 0))} />
              <HStack mt="1rem" fontSize="small" color="blue.600">
                <BiHelpCircle />
                <Text>Klik kartu ini untuk membayar</Text>
              </HStack>
            </CardBody>
          </Card>
        </Box>}

        <Box>
          <Heading size="md">
            Riwayat transaksi
          </Heading>

          <form style={{flex: 1}} onSubmit={handleSubmit(onSearch)}>
            <Flex mt="1rem" gap="1rem">
              <Button isLoading={isLoading} type="submit" colorScheme="teal">
                Cari
              </Button>
              <FormControl>
                <InputGroup maxWidth="md">
                  <InputRightElement>
                    <BiSearch />
                  </InputRightElement>
                  <Input
                    type="text"
                    placeholder="Cari transaksi"
                    {...register("query")} />
                </InputGroup>
                <FormErrorMessage>{errors.query?.message as string | undefined}</FormErrorMessage>
              </FormControl>
            </Flex>
          </form>

          {(props.success?.length === 0) && <EmptyData />}

          <Box key={Math.random()}>
            <DataView cursor={props.cursor} query={props.query} data={props.success} done={props.done} />
          </Box>
        </Box>
      </VStack>
    </Box>
  );
}