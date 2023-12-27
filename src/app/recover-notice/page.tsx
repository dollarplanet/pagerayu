import {Card, CardBody, CardHeader, Center, Heading, Text } from "@chakra-ui/react";

export default function RecoverNoticePage () {
  return (
    <Center h="100vh">
      <Card w="md">
        <CardHeader>
          <Heading>Cek Email</Heading>
        </CardHeader>
        <CardBody>
          <Text>
            Silahkan cek kotak masuk email anda untuk mereset password
          </Text>
        </CardBody>
      </Card>
    </Center>
  );
}
