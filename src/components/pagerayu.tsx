import {Box, HStack, Link, Text} from "@chakra-ui/react";

export function Pagerayu() {
  return (
    <Box>
      <Link
        href="/"
        _hover={{
          textDecoration: "none",
        }}>
        <HStack
          gap="0"
          align="end">
          <Text
            fontSize="2rem"
            fontWeight="bold">Pagerayu</Text>
          <Text
            marginBottom="4px"
            fontSize="0.8rem">.com</Text>
        </HStack>
      </Link>
    </Box>
  );
}
