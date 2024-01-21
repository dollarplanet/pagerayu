"use client";

import {Box} from "@chakra-ui/react";

type Props = {
  params: any;
};

export default function CommentPage(props: Props) {
  return <Box>{props.params.id}</Box>;
}
