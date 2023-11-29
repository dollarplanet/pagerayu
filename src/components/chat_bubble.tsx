import {indonesianFormatShorted} from "@/helpers/date_formatter";
import {Greeting} from "@/models/greeting";

type Props = {
  value: Greeting,
};

export function ChatBubble(props: Props) {
  return (
    <div className="chat chat-start">
      <div className="chat-image avatar">
        <div className="w-10 rounded-full text-center bg-secondary">
          <span className="m-0 p-0 text-secondary-content text-3xl">
            {props.value.writer.charAt(0)}
          </span>
        </div>
      </div>

      <div className="chat-header flex gap-2 items-end">
        <span className="font-bold">{props.value.writer}</span>
        {props.value.attend && <span className="text-xs opacity-50">Hadir</span>}
      </div>

      <div className="chat-bubble chat-bubble-neutral">{props.value.description}</div>

      <time className="chat-footer">
        {props.value.createDate && indonesianFormatShorted(props.value.createDate.getMilliseconds())}
      </time>
    </div>
  );
}
