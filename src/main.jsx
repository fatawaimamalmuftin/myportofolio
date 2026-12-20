import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./editorial.css";
import "./design-system.css";
import "./experience.css";
import "./lab.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);