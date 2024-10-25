import {EditableProps, EditableText} from "./editable-text";

export function EditableTextarea(props: EditableProps) {
  return <EditableText {...props} textarea />;
}