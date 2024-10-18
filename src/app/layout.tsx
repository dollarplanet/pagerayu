import "./global.css";

type Props = {
  children: any,
}

export default async function RootLayout(props: Props) {
  return (
    <html lang="en">
      <body className="font-albert">
        <link rel="icon" href="/favicon.ico?v=2" sizes="any" />

        {props.children}
      </body>
    </html>
  );
}
