import "./global.css";

type Props = {
  children: any,
}

export default async function RootLayout(props: Props) {
  return (
    <html lang="en">
      <body className="font-albert">
        {props.children}
      </body>
    </html>
  );
}
