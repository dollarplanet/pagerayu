type Props = {
  title: string,
  children: string,
};

export function FeatureCard(props: Props) {
  return (
    <div className="p-4 bg-white rounded shadow-lg hover:shadow-2xl flex flex-col items-start gap-8">
      <h3 className="font-bold text-lg">{props.title}</h3>
      {props.children}
    </div>
  );
}