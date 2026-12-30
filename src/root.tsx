import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import ActionBar from "./components/ActionBar";

// Tous les styles sont chargés ici, dans cet ordre, pour toutes les pages.
import "./index.css";
import "./assets/styles/layout.css";
import "./assets/styles/cards.css";
import "./assets/styles/home.css";
import "./assets/styles/detail.css";
import "./assets/styles/contact.css";
import "./assets/styles/innovations.css";
import "./assets/styles/text.css";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <div id="root">
      <NavBar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ActionBar />
    </div>
  );
}
