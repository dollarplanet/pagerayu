import {HStack, Link, Text} from "@chakra-ui/react";
import {IconType} from "react-icons";

type Props = {
  icon: IconType,
  children: string,
  onClick?: () => void,
  selected?: boolean,
};

export function SidebarMenu(props: Props) {
  return (
    <Link
      _hover={{
        textDecoration: "none",
      }}
      width="100%">
      <HStack
        onClick={props.onClick}
        fontWeight={props.selected ? "bold" : "semibold"}
        textColor={props.selected ? "teal.400" : "gray.600"}
        padding="8px"
        _hover={{
          bgColor: "gray.100",
        }}>
        <props.icon size="18px" />
        <Text>
          {props.children}
        </Text>
      </HStack>
    </Link>
  );
}
