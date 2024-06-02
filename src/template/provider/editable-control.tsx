import { useEditableControls, IconButton, Box } from "@chakra-ui/react";
import {BiCheckCircle, BiEdit} from "react-icons/bi";

export function EditableControl() {
  const {
    isEditing,
    getSubmitButtonProps,
    getEditButtonProps,
  } = useEditableControls();

  return (
    <Box zIndex={100} position="absolute" right="-1rem" top="-1rem">
      {isEditing && <IconButton aria-label="check" size='sm' icon={<BiCheckCircle size="1.5rem" />} {...getSubmitButtonProps()} />}
      {!isEditing && <IconButton aria-label="edit" size='sm' icon={<BiEdit size="1.5rem" />} {...getEditButtonProps()} />}
    </Box>
  );
}