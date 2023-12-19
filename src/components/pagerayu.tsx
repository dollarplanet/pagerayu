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
            fontSize="20px"
            fontWeight="bold">Pagerayu</Text>
          <Text
            marginBottom="4px"
            fontSize="10px">.com</Text>
        </HStack>
      </Link>
    </Box>
  );
}
