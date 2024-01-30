import {Card, CardBody, CardHeader, Heading} from "@chakra-ui/react";

type Props = {
  title: string,
  children: string,
};

export function FeatureCard(props: Props) {
  return (
    <Card shadow="xl" _hover={{shadow: "2xl"}}>
      <CardHeader>
        <Heading size="sm">{props.title}</Heading>
      </CardHeader>
      <CardBody color="gray">
        {props.children}
      </CardBody>
    </Card>
  );
}