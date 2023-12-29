"use client";

import { Box } from "@chakra-ui/react";

export function VerticalLine() {
  return <Box width="1px" height="100%" background="gray.100" />;
}

export function HorizontalLine() {
  return <Box height="1px" width="100%" background="gray.100" />;
}