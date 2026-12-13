import "./sample.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { ThemeProvider } from "@/context/ThemeProvider";

import { PdfSample } from "./PdfSample";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The page has no element with the id 'root'.");
}

createRoot(rootElement).render(
  <StrictMode>
    <ThemeProvider>
      <PdfSample />
    </ThemeProvider>
  </StrictMode>,
);
