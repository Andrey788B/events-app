import type { AppProps, AppContext } from "next/app";
import { trpc } from "@/shared/api";
import { SessionProvider, getSession } from "next-auth/react";
import { Header } from "@/widgets/header";

import "@/app/global.css";

function App({ Component, pageProps }: AppProps) {
  return (
    <SessionProvider session={pageProps.session}>
      <div className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-4xl px-4">
          <Header />
          <main className="pb-16">
            <Component {...pageProps} />
          </main>
        </div>
      </div>
    </SessionProvider>
  );
}

App.getInitialProps = async (ctx: AppContext) => {
  return {
    pageProps: {
      session: await getSession(ctx.ctx),
    },
  };
};

export default trpc.withTRPC(App);
