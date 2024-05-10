"use client";

import {Card, CardBody, Center, HStack, Spinner, Text} from "@chakra-ui/react";
import {ReactNode} from "react";
import {BiError} from "react-icons/bi";

type Props = {
  children?: ReactNode,
  messageType: "loading" | "warning" | "invitation",
  className?: string,
};

export function FullScreenMessage(props: Props) {
  let icon = <Spinner />;

  if(props.messageType == "warning") {
    icon = <BiError size={30}/>;
  }

  return (
    <Center height="100%">
      <Card bgColor="white">
        <CardBody>
          <HStack>
            {icon}
            <Text>{props.children}</Text>
          </HStack>
        </CardBody>
      </Card>
    </Center>
  );
}
