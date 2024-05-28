"use client";
import {GetByCreator} from "@/app/in/invitation/get-by-creator-action";
import {STATUS} from "@/helpers/status";
import {ArrayElement} from "@/helpers/utils";
import {
  Card,
  CardBody,
  Text,
  Flex,
  Heading,
  Stack,
  Button,
  HStack,
  Badge,
  IconButton,
} from "@chakra-ui/react";
import Link from "next/link";
import { BiEdit, BiSolidCart, BiSolidCheckCircle, BiSolidDiscount, BiTrash } from "react-icons/bi";

type Props = {
  onDelete?: (id: number) => void,
  onRecover?: (id: number) => void,
  index: number,
};

export function InvitationCard(props: ArrayElement<GetByCreator> & Props): JSX.Element {
  return (
    <Card size="sm">
      <CardBody>
        <Flex direction={["column", "column", "row"]}>
          <Stack flex="1" gap="0">
            <HStack>
              <Badge>
                {props.index}
              </Badge>
              <Heading size="sm">
                {props.man} & {props.woman}
              </Heading>
            </HStack>
            <Text>
              pagerayu.com/from/<span style={{fontWeight: "bold", color: "teal"}}>{props.url}</span>
            </Text>
          </Stack>
          <Flex marginTop={["10px", "10px", "0px"]} gap="5px" direction={["column", "column", "row"]}>
            {(props.status == STATUS.TRASH) && <Button colorScheme="red" variant="outline" onClick={() => props.onRecover?.(props.id)}>
              Pulihkan
            </Button>}
            <Flex gap="5px">
              {(props.status == STATUS.UNPAID) && <Link href="/in/checkout">
                <IconButton aria-label="bayar" colorScheme="red" variant="outline" icon={<BiSolidCart />} />
              </Link>}
              {(props.status == STATUS.WAITPAYMENT) && <Link href="/in/transaction">
                <IconButton aria-label="bayar" colorScheme="orange" variant="outline" icon={<BiSolidDiscount />} />
              </Link>}
              {(props.status == STATUS.PAID) && <IconButton aria-label="lunas" colorScheme="green" variant="outline" icon={<BiSolidCheckCircle />} />}
              {(props.status == STATUS.PAID) && <IconButton onClick={() => props.onDelete?.(props.id)} aria-label="hapus" icon={<BiTrash />} />}
              {!(props.status == STATUS.TRASH) && <Link href={`/in/modify/${props.id}`}>
                <IconButton aria-label="edit" icon={<BiEdit />} />
              </Link>}
            </Flex>
          </Flex>
        </Flex>
      </CardBody>
    </Card>
  );
}
