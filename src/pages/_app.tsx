import type { AppProps } from "next/app";
import GlobalTheme from "@/styles/GlobalTheme";
import { Analytics } from "@vercel/analytics/react";

function App({ Component, pageProps }: AppProps) {
  return (
    <GlobalTheme>
      <Component {...pageProps} />
      <Analytics />
    </GlobalTheme>
  );
}

export default App;