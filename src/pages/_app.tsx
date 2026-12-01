import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Cinzel, Inter } from "next/font/google";
import { CartContextProvider } from "../../components/global/CartContext.js";

// HUMO Perfumería: Cinzel para títulos, Inter para texto
const heading = Cinzel({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-heading" });
const body = Inter({ subsets: ["latin"], variable: "--font-body" });

export default function App({ Component, pageProps }: AppProps) {
  return (
    <main className={`${heading.variable} ${body.variable} font-body`}>
      <CartContextProvider>
        <Component {...pageProps} />
      </CartContextProvider>
    </main>
  )
}
