import {AccordionButton, AccordionPanel, Box} from "@chakra-ui/react";
import {ReactNode} from "react";

type Props = {
  children: ReactNode;
};

export function ModifyAccordionButton(props: Props) {
  return (
    <AccordionButton _expanded={{color: "teal", bg: "gray.100"}}>
      {props.children}
    </AccordionButton>
  );
}

export function ModifyAccordionPanel(props: Props) {
  return (
    <AccordionPanel>
      <Box maxWidth="md">
        {props.children}
      </Box>
    </AccordionPanel>
  );
}