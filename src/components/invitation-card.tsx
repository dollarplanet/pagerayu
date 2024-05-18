"use client";

import {InvitationGetterByCreator} from "@/app/api/invitation/by-creator/get";
import {ArrayElement} from "@/helpers/utils";
import {Card, CardBody, Text, Flex, Heading, Stack, Button, Menu, MenuButton, MenuList, MenuItem, HStack, Badge, IconButton} from "@chakra-ui/react";
import Link from "next/link";
import {useRouter} from "next/navigation";
import {BiComment, BiEdit, BiGridAlt, BiTrash} from "react-icons/bi";

type Props = {
  onDelete?: (id: number) => void,
  onRecover?: (id: number) => void,
  index: number,
};

export function InvitationCard(props: ArrayElement<InvitationGetterByCreator> & Props): JSX.Element {
  const onTrash = props.status >= 30 && props.status < 40;
  const notPaid = props.status < 20;
  const router = useRouter();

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
            {onTrash && <Button colorScheme="red" onClick={() => props.onRecover?.(props.id)}>
              Pulihkan
            </Button>}
            <Flex gap="5px">
              {!onTrash && <Link href="/in/checkout">
                <Button fontSize="small" flex="1" colorScheme={notPaid ? "red" : "green"} variant="ghost">
                  {notPaid ? "Belum Bayar" : "Lunas"}
                </Button>
              </Link>}
              {!onTrash && <Menu autoSelect={false}>
                <MenuButton icon={<BiGridAlt />} aria-label="menu" as={IconButton} />
                <MenuList>
                  <MenuItem onClick={() => router.push(`/in/comment/${props.id}`)} icon={<BiComment />}>
                    Komentar
                  </MenuItem>
                  {!notPaid && <MenuItem onClick={() => props.onDelete?.(props.id)} textColor="red" icon={<BiTrash color="red" />}>
                    Buang
                  </MenuItem>}
                </MenuList>
              </Menu>}
              {!onTrash && <Link href={`/in/modify/${props.id}`}>
                <IconButton aria-label="edit" icon={<BiEdit />} />
              </Link>}
            </Flex>
          </Flex>
        </Flex>
      </CardBody>
    </Card>
  );
}
