/*the react import pulls from the react library, reactdom allows the browser to load the content,
 both app and index are linkk those files to this one */
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
/* this func links "roots" the app to browser dom*/ 
function renderApp() {
  const rootEl = document.getElementById("root");
  if (!rootEl) throw new Error("Root element #root not found");

  const root = ReactDOM.createRoot(rootEl);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

renderApp();
