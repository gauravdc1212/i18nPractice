import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./index.css";

import "./i18n/config/i18n";

import I18nProvider from "./app/providers/I18nProvider";

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <I18nProvider>
      <App />
    </I18nProvider>
  </React.StrictMode>
);