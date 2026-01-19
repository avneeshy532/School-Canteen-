import 'bootstrap/dist/css/bootstrap.min.css';
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { CanteenProvider } from "./context/CanteenContext";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <CanteenProvider>
    <App />
  </CanteenProvider>
);




