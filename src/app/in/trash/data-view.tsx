"use client";

import {InvitationCard} from "@/components/invitation-card";
import {Flex, Center, Spinner, useToast} from "@chakra-ui/react";
import getByCreatorAction, {GetByCreatorAction} from "./get-by-creator-action";
import {useInView} from "framer-motion";
import {useState, useRef, useEffect} from "react";

type Props = {
  onDelete: (id: number) => void,
  query?: string,
}

export default function(props: GetByCreatorAction & Props) {
  const [data, setData] = useState(props.data ?? []);
  const toast = useToast();
  const [isDone, setIsDone] = useState(props.done ?? true);

  const ref = useRef(null);
  const loaderShowed = useInView(ref);

  async function getData() {
    const res = await getByCreatorAction({
      cursor: props.cursor ?? 0,
      query: props.query,
    });

    if(res.error) {
      toast({
        description: res.error,
        status: "error",
      });
    }

    setIsDone(res.done ?? true);
    setData(prev => {
      return [...prev, ...(res.data ?? [])];
    });
  }

  useEffect(() => {
    if(loaderShowed) {
      getData();
    }
  }, [loaderShowed]);
  return (
    <Flex mt="1rem" gap="5px" direction="column" paddingBottom="100px">
      {data.map(function(value: any, index) {
        return <InvitationCard key={value.url} {...value} index={index + 1} onDelete={props.onDelete} />;
      })}

      <Flex paddingY="40px" width="100%" justify="center">
        {!isDone && <Center ref={ref}>
          <Spinner />
        </Center>}
      </Flex>
    </Flex>
  );
}