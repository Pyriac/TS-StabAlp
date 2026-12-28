import type { ReactNode } from "react";
import { Links, Meta, Outlet, Scripts, ScrollRestoration } from "react-router";

import NavBar from "./components/NavBar";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Tous les styles sont chargés ici, dans cet ordre : plusieurs règles sont globales
// (section, article, h1...) et doivent s'appliquer à toutes les pages.
import "./assets/styles/navBar.css";
import "./assets/styles/header.css";
import "./assets/styles/footer.css";
import "./assets/styles/App.css";
import "./assets/styles/titles.css";
import "./assets/styles/home.css";
import "./assets/styles/button.css";
import "./index.css";
import "./assets/styles/prestations.css";
import "./assets/styles/progress.css";
import "./assets/styles/popUp.css";
import "./assets/styles/realisation.css";
import "./assets/styles/innovations.css";
import "./assets/styles/iframe.css";
import "./assets/styles/notFound.css";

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
        <Header />
        <Outlet />
        <Footer />
      </main>
    </div>
  );
}
