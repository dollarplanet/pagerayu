import {
  Box,
  Editable,
  EditablePreview,
  EditableTextarea,
  FormControl,
  FormErrorMessage,
  Input,
} from "@chakra-ui/react";
import {InvitationProps} from "./provider/invitation-interface";
import {EditableControl} from "./provider/editable-control";

export default function({content, forms}: InvitationProps) {
  return (
    <>
      <Editable isPreviewFocusable={false} defaultValue={content?.invitationDetail?.openingSentence}>
        <Box pos="relative">
          <EditablePreview />
          {forms && <FormControl isInvalid={forms.formState.errors["place_of_birth"] != undefined}>
            <Input {...forms.register("place_of_birth")} as={EditableTextarea} height="10rem"/>
            <FormErrorMessage>{forms.formState.errors["place_of_birth"]?.message as any}</FormErrorMessage>
          </FormControl>}
          {forms && <EditableControl />}
        </Box>
      </Editable>
    </>
  );
}