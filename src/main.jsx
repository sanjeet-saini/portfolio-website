import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";
import "./experiments/experiments.css";
import { applyExperimentClasses } from "./experiments/config";

applyExperimentClasses();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
