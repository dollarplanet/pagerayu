"use client";

import {accessLibrary} from "@/helpers/utils";
import {Badge, HStack, Text} from "@chakra-ui/react";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {useEffect, useState} from "react";
import {IconType} from "react-icons";

type Props = {
  icon: IconType,
  children: string,
  onClick?: () => void,
  path: string,
  role?: string,
  badge?: number,
};

export function SidebarMenu(props: Props) {
  const pathname = usePathname();
  const [selected, setSelected] = useState(false);

  useEffect(() => {
    setSelected(pathname == props.path);
  }, [pathname]);

  const access = accessLibrary.get(props.path);
  const notPermitted = props.role && !access?.includes(props.role);

  if(notPermitted) return null;

  return (
    <Link prefetch={false} href={props.path} style={{width: "100%"}}>
      <HStack
        onClick={props.onClick}
        fontWeight={selected ? "bold" : "semibold"}
        textColor={selected ? "teal.400" : "gray.600"}
        padding="8px"
        width="100%"
        _hover={{
          bgColor: "gray.100",
        }}>
        <props.icon size="18px" />
        <Text>
          {props.children}
        </Text>
        {props.badge && (props.badge > 0) && <Badge
          colorScheme="red"
          rounded="1rem"
          variant="solid">
          {props.badge}
        </Badge>}
      </HStack>
    </Link>
  );
}
