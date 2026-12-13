import "./styles/index.css";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { App } from "@/App";
import { ErrorBoundary } from "@/components/layout/ErrorBoundary";
import { removeStoredSession } from "@/context/session-storage";
import { SessionProvider } from "@/context/SessionProvider";
import { ThemeProvider } from "@/context/ThemeProvider";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The page has no element with the id 'root'.");
}

createRoot(rootElement).render(
  <StrictMode>
    <ErrorBoundary onStartOver={removeStoredSession}>
      <ThemeProvider>
        <SessionProvider>
          <App />
        </SessionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  </StrictMode>,
);
