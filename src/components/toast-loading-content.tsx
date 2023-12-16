type Props = {
  message: string,
  value?: number,
  max?: number,
};

export function ToastLoadingContent(props: Props) {
  let trueValue = 0;

  if (props.max && props.value) {
    trueValue = props.value < props.max - props.max / 10 ? props.value : props.value - (props.max / 20);
  }

  return (
    <div>
      <progress className="progress w-full" value={props.value && trueValue} max={props.max}></progress>
      <span>{props.message}</span>
    </div>
  );
}
