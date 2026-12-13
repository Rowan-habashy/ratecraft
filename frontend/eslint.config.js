import js from "@eslint/js";
import { defineConfig, globalIgnores } from "eslint/config";
import reactHooks from "eslint-plugin-react-hooks";
import tseslint from "typescript-eslint";

const pdfLibraries = {
  group: ["html2canvas-pro", "html2canvas-pro/*", "jspdf", "jspdf/*"],
  message: "Only the PDF helper imports the PDF libraries.",
};

const reactLibraries = {
  group: ["react", "react/*", "react-dom", "react-dom/*"],
  message: "Helpers do not depend on React.",
};

// A later entry replaces the same rule from an earlier one, so each entry lists all its restrictions.
function restrictImports(...patterns) {
  return { "no-restricted-imports": ["error", { patterns }] };
}

export default defineConfig(
  globalIgnores(["dist", "coverage"]),
  js.configs.recommended,
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      tseslint.configs.recommendedTypeChecked,
      reactHooks.configs.flat.recommended,
    ],
    languageOptions: { parserOptions: { projectService: true } },
    rules: { "react-hooks/exhaustive-deps": "error" },
  },
  {
    files: ["src/**/*.{ts,tsx}"],
    rules: restrictImports(pdfLibraries),
  },
  {
    files: ["src/helpers/**/*.{ts,tsx}"],
    rules: restrictImports(reactLibraries, pdfLibraries),
  },
  {
    files: ["src/helpers/pdf.ts"],
    rules: restrictImports(reactLibraries),
  },
  {
    // The import rule above does not see import(), which is how the PDF libraries load on demand.
    // \u002F is a slash, which a selector cannot contain directly.
    files: ["src/**/*.{ts,tsx}"],
    ignores: ["src/helpers/pdf.ts"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "ImportExpression[source.value=/^(html2canvas-pro|jspdf)(\\u002F|$)/]",
          message: pdfLibraries.message,
        },
      ],
    },
  },
);
