import "./global.css";

type Props = {
  children: any,
}

export default async function RootLayout(props: Props) {
  return (
    <html lang="en">
      <body className="font-albert">
        <link rel="icon" href="/common/favicon.ico" sizes="32x32" />

        {props.children}
      </body>
    </html>
  );
}
