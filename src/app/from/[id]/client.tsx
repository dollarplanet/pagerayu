"use client";

import CoverProvider from "@/template/provider/cover-provider";
import NavigationProvider from "@/template/provider/navigation-provider";
import { Text, VStack } from "@chakra-ui/react";
import {useEffect} from "react";

export default function({url, data}: {url: string, data: any}) {
  useEffect(() => {
    console.log(data);
    console.log(url);
  }, []);

  return (
    <CoverProvider>
      <NavigationProvider>
        <VStack p="2rem" color="white">
          <Text>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            Praesent euismod tortor vel mi aliquam, at volutpat lorem
            tristique. Sed at nunc non leo consequat vulputate.
          </Text>

          <Text>
            Ut in nulla eget lectus dignissim lobortis. Nullam
            auctor, nunc ut commodo pretium, nunc felis porttitor nisi,
            non pharetra metus dolor vel augue. Proin eget sapien
            vitae nunc dictum bibendum.
          </Text>

          <Text>
            Nulla facilisi. Sed eget libero eu nunc auctor dictum.
            Nullam eget purus et nisl molestie euismod at at nisi.
            Nullam eget risus ut purus tristique ultricies.
          </Text>

          <Text>
            Aliquam erat volutpat. In hac habitasse platea dictumst.
            Sed eget nunc vel felis aliquam elementum. Sed id nisl
            vitae turpis sagittis sollicitudin.
          </Text>

          <Text>
            Mauris ac nunc id nibh elementum eleifend. Ut eu
            feugiat ligula. Nullam eget nunc eu ligula fringilla
            aliquam.
          </Text>

          <Text>
            Sed et nunc vitae nunc bibendum ultricies. Nullam
            commodo, eros quis vestibulum aliquam, nunc tellus
            malesuada arcu, at tristique nunc nibh et enim.
          </Text>

          <Text>
            Vestibulum ante ipsum primis in faucibus orci luctus et
            ultrices posuere cubilia curae; Vivamus posuere, nunc
            eget sollicitudin consequat, tortor nunc tempus nisi,
            vel tincidunt ipsum urna sed turpis. Nulla facilisi.
            Sed pharetra, nunc id hendrerit vulputate, nisl sem
            blandit ipsum, at lacinia nibh nisl in mi.
          </Text>

          <Text>
            Sed id nisl vitae turpis sagittis sollicitudin.
            Pellentesque habitant morbi tristique senectus et netus
            et malesuada fames ac turpis egestas. Nullam eget
            elementum nulla. Mauris ut semper lacus. Duis vel
            turpis lorem.
          </Text>

          <Text>
            Duis id nunc id nibh elementum eleifend. In hac habitasse
            platea dictumst. Sed eget nunc vel felis aliquam elementum.
          </Text>

          <Text>
            Nunc quis tellus quis sem fermentum pharetra. Suspendisse
            potenti. Mauris eget lorem euismod, elementum nunc eu,
            blandit nibh. Sed ac nunc in dolor facilisis suscipit.
            Sed varius, nibh eu mattis blandit, ex sapien feugiat
            mi, quis cursus nisl nisl non enim.
          </Text>

          <Text>
            Aliquam erat volutpat. Nulla facilisi. Sed eget nunc vel
            felis aliquam elementum. Sed id nisl vitae turpis
            sagittis sollicitudin.
          </Text>

          <Text>
            Sed id nisl vitae turpis sagittis sollicitudin.
            Pellentesque habitant morbi tristique senectus et netus
            et malesuada fames ac turpis egestas. Nullam eget
            elementum nulla. Mauris ut semper lacus. Duis vel
            turpis lorem.
          </Text>

          <Text>
            Duis id nunc id nibh elementum eleifend. In hac habitasse
            platea dictumst. Sed eget nunc vel felis aliquam elementum.
          </Text>

          <Text>
            Nunc quis tellus quis sem fermentum pharetra. Suspendisse
            potenti. Mauris eget lorem euismod, elementum nunc eu,
            blandit nibh. Sed ac nunc in dolor facilisis suscipit.
            Sed varius, nibh eu mattis blandit, ex sapien feugiat
            mi, quis cursus nisl nisl non enim.
          </Text>
        </VStack>
      </NavigationProvider>
    </CoverProvider>
  );
}