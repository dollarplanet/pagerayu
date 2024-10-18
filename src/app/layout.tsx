import "./global.css";

type Props = {
  children: any,
}

export default async function RootLayout(props: Props) {
  return (
    <html lang="en">
      <body className="font-albert">
        <link
          rel="icon"
          href="/icon.ico?<generated>"
          type="image/<generated>"
          sizes="<generated>"
        />

        {props.children}
      </body>
    </html>
  );
}
