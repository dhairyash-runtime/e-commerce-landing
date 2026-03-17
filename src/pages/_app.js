import "@/styles/globals.css";
import Head from "next/head";

export default function App({ Component, pageProps }) {
  return (
    <>
      <Head>
        <title>Runtime Solutions</title>
        <link rel="icon" href="/runtime_icon.png" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}
