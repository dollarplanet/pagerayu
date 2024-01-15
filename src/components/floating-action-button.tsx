import {Box} from "@chakra-ui/react";
import {ReactNode} from "react";

type Props = {
  children: ReactNode;
};

export function FloatingActionButton(props: Props) {
  return (
    <Box
      position="fixed"
      bottom={["16px", "16px", "28px"]}
      right={["16px", "16px", "28px"]}>
      {props.children}
    </Box>
  );
}