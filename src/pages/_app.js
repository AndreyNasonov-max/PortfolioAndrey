import "../styles/globals.css";

import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
import Head from "next/head";

export default function MyApp({ Component, pageProps }) {
  return (
    <>
    <Head>
        <title>Andrey Nasonov | Portfolio</title>
    </Head>
    <Navbar />
    <Component {...pageProps} />
    <Footer />
    </>
  );
}