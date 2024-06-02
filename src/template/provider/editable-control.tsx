import {useEditableControls, IconButton, Box, Editable, EditableInput, EditablePreview, FormControl, FormErrorMessage, Input, ResponsiveValue} from "@chakra-ui/react";
import {ComponentProps} from "react";
import {BiCheckCircle, BiEdit} from "react-icons/bi";
import {InvitationProps} from "./invitation-interface";

export function EditableControl() {
  const {
    isEditing,
    getSubmitButtonProps,
    getEditButtonProps,
  } = useEditableControls();

  return (
    <Box zIndex={10} position="absolute" right="-1rem" top="-1rem">
      {isEditing && <IconButton aria-label="check" size='sm' icon={<BiCheckCircle size="1.5rem" />} {...getSubmitButtonProps()} />}
      {!isEditing && <IconButton aria-label="edit" size='sm' icon={<BiEdit size="1.5rem" />} {...getEditButtonProps()} />}
    </Box>
  );
}

type Props = {
  defaultValue: string | undefined,
  tag: string,
  as?: any,
  inputHeight?: ResponsiveValue<number | (string & {})>
}

export function TextEdit(props: Props & InvitationProps & ComponentProps<typeof Editable>) {

  return (
    <Editable {...props} as={undefined} px="2rem" isPreviewFocusable={false}>
      <Box pos="relative">
        <EditablePreview />
        {props.forms && <FormControl isInvalid={props.forms.formState.errors[props.tag] != undefined}>
          <Input {...props.forms.register(props.tag)} as={props.as ?? EditableInput} height={props.inputHeight} />
          <FormErrorMessage>{props.forms.formState.errors[props.tag]?.message as any}</FormErrorMessage>
        </FormControl>}
        {props.forms && <EditableControl />}
      </Box>
    </Editable>
  );
}