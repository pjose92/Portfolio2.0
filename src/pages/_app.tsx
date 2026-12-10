
import type { AppProps } from "next/app";
import { Analytics } from "@vercel/analytics/react";

import GlobalTheme from "@/styles/GlobalTheme";
import { geist, geistMono } from "@/styles/fonts";

function App({ Component, pageProps }: AppProps) {
  return (
    <div className={`${geist.variable} ${geistMono.variable}`}>
      <GlobalTheme>
        <Component {...pageProps} />
        <Analytics />
      </GlobalTheme>
    </div>
  );
}

export default App;
