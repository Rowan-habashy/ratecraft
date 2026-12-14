# Testing and Traceability

[← System Design index](README.md)

## Testing

Automated tests are kept in `tests/`. Helpers, schemas, and the reducer are tested as plain functions, without React. Test rules, coverage, and the Definition of Done are in the [Engineering Standards](../engineering-standards/testing.md).

| Level | Covers | Stories |
| --- | --- | --- |
| Helper unit tests | Reference examples, rounding, boundaries at one cent, extreme values | US-01 to US-08 |
| Helper invariant tests | INV-01 to INV-11 over many generated inputs with a fixed seed | US-03, US-05 to US-07 |
| Validation tests | Every limit, just inside and just outside; formats | US-10 |
| Reducer and session tests | Navigation, reset, isolation (INV-12), damaged or blocked storage | US-02, US-09, US-11, US-12, US-14 |
| Component tests | Wizard, report types, hidden results (INV-13), simulator, export states with capture replaced by a test double | US-08 to US-15 |
| Theme tests | First visit, choice, saving, unknown or blocked storage, session unchanged | US-18 |
| Manual browser checks | Full journey in both themes, no flash on load, contrast, keyboard, screen reader, 360 px, response time, network traffic | US-16 to US-18 |
| Manual PDF checks | Each browser: offer report, negative earnings, pricing-only, active simulation, extreme values, export from the Dark theme | US-15 |

## Traceability

The [Design System](../design-system/README.md) applies to every requirement with a user interface and is not repeated in each row.

| Requirement | Jobs | Stories | Rules | Technical decisions | Design sections |
| --- | --- | --- | --- | --- | --- |
| FR-01 | JTBD-01, JTBD-02 | US-01, US-02, US-10 | BR-01, BR-02 | TDR-03, TDR-06 | [Financial calculations](data-and-calculations.md#financial-calculations), [Validation and errors](validation-and-state.md#validation-and-errors) |
| FR-02 | JTBD-02, JTBD-03 | US-03, US-04, US-10 | BR-03 to BR-07, BR-15 | TDR-03, TDR-06 | [Financial calculations](data-and-calculations.md#financial-calculations), [Validation and errors](validation-and-state.md#validation-and-errors) |
| FR-03 | JTBD-03, JTBD-04 | US-05, US-08, US-10 | BR-08 to BR-10, BR-16 | TDR-03, TDR-06 | [Data structures](data-and-calculations.md#data-structures), [Financial calculations](data-and-calculations.md#financial-calculations) |
| FR-04 | JTBD-03, JTBD-04 | US-06, US-08 | BR-12, BR-13, BR-16 | TDR-03, TDR-06 | [Financial calculations](data-and-calculations.md#financial-calculations) |
| FR-05 | JTBD-05 | US-07 | BR-11 | TDR-03, TDR-06 | [Financial calculations](data-and-calculations.md#financial-calculations) |
| FR-06 | JTBD-01 to JTBD-04, JTBD-06, JTBD-07 | US-02, US-09 to US-12, US-16 to US-18 | BR-17 (reset) | TDR-04, TDR-05, TDR-10 | [Validation and errors](validation-and-state.md#validation-and-errors), [State and navigation](validation-and-state.md#state-and-navigation), [Session lifecycle](validation-and-state.md#session-lifecycle) |
| FR-07 | JTBD-01, JTBD-03, JTBD-04, JTBD-06 | US-08, US-13, US-17 to US-19 | BR-14, BR-16, BR-18 | TDR-07, TDR-10 | [Report and charts](report-and-simulator.md#report-and-charts) |
| FR-08 | JTBD-04 to JTBD-06 | US-14, US-18, US-20 | BR-17 | TDR-04, TDR-06, TDR-10 | [Negotiation simulator](report-and-simulator.md#negotiation-simulator) |
| FR-09 | JTBD-07 | US-15, US-16 | BR-16 to BR-18 | TDR-08 | [PDF export](pdf-export.md) |
