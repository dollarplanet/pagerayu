"use client";

import {Card, CardBody, CardHeader, Center, Heading, Text } from "@chakra-ui/react";

type Props = {
  params: any;
};

export default function RecoverNoticePage (props: Props) {
  return (
    <Center h="100vh">
      <Card w="md">
        <CardHeader>
          <Heading>Cek Email</Heading>
        </CardHeader>
        <CardBody>
          <Text>
            Silahkan cek kotak masuk email anda untuk melanjutkan proses {props.params.message.replace("-", " ")}
          </Text>
        </CardBody>
      </Card>
    </Center>
  );
}
