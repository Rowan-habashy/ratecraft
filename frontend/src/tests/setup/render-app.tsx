import { render } from "@testing-library/react";

import { App } from "@/App";
import { ThemeProvider } from "@/context/ThemeProvider";

/** Renders the application with its real providers, as main.tsx does. */
export function renderApp() {
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  );
}
