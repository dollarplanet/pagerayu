"use client";

import {Box} from "@chakra-ui/react";

type Props = {
  id: string;
};

export default function CommentPage(props: Props) {
  return <Box>{props.id}</Box>;
}
