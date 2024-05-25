export type EditableType = {
  onEdit: () => void,
}

export interface InvitationProps {
  content: any,
  editable: EditableType,
}