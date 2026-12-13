# Reliability, Security, and Privacy

[← Engineering Standards index](README.md)

## Errors and reliability

| Kind | Examples | Handling |
| --- | --- | --- |
| **Expected** | Invalid input, no offer, blocked storage, failed PDF | Normal result or message. The user can continue |
| **Unexpected** | Programming mistake, impossible value | Stop, and show the error boundary. Never show a doubtful result |

Each case is defined in [TDR-05](../../TDRs/TDR-05-validation-with-zod-and-error-handling.md). **Must:**

1. Validate at the edges, through schemas. A result exists only when all its inputs are valid.
2. Messages say what happened, what is safe, and what to do next, in plain language.
3. Use try/catch only where something outside our control can fail: browser storage, and PDF creation. Catch, handle, and inform.
4. Never ignore an error silently. An empty catch block is a defect.
5. The application-level error boundary is enough. Add another only where part of a page can fail and the rest remains useful.
6. After any failure, inputs remain, controls work again, and retrying is possible.
7. Never show `NaN`, `Infinity`, `undefined`, or a technical error to the user.

## Security and privacy

**Must**

1. Treat field text and stored data as untrusted. Validate before use.
2. Keep financial data only in memory and Session Storage, and the theme choice only in Local Storage ([PRD](../../PRDs/workflows-and-report.md#session-behavior)). Nothing goes into page addresses or cookies.
3. Send nothing: no analytics, error reporting, remote fonts, or remote scripts.
4. Never write inputs, results, or session content to the console or an error message. Released code has no debugging output.
5. Let React display text. Do not insert raw HTML or run text as code.
6. Use fictional figures in tests, examples, and screenshots.
7. Run `npm audit` in `frontend/` before a release. Fix serious problems that affect released code, or record why they do not apply.
8. Collect nothing that a requirement does not need.
