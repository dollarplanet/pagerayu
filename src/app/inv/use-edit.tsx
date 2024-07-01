import {useState} from "react";
import updateInvitationAction from "./update-invitation-action";

export type InvitationOnSubmit = (data: {url: string, key: string, value: any}) => void;
export function useEdit() {
  const [loading, setLoading] = useState([] as string[]);
  const onSubmit: InvitationOnSubmit = async (data) => {
    try {
      setLoading(prev => {
        if (prev.includes(data.key)) {
          return prev;
        } else {
          return [...prev, data.key];
        }
      });
      
      await updateInvitationAction(data);

    } finally {
      setLoading(prev => {
        return prev.filter(key => key != data.key);
      });
    }
  };

  return {
    onSubmit,
    loading,
    setLoading,
  };
}