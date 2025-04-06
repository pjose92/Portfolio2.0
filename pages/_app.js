import GlobalTheme from "@/styles/GlobalTheme";
import { Analytics } from "@vercel/analytics/react";

function App({ Component, pageProps }) {
  return (
    <>
      <GlobalTheme>
        <Component {...pageProps} />
        <Analytics />
      </GlobalTheme>
    </>
  );
}

export default App;
