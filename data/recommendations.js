/* OpenSafetyRec data. Every row is typed and checked by hand.
   Use `backticks` for recommendation text so quotes and line breaks are safe. */

// One entry per report. Fill from the report cover.
window.REPORTS = {
  "VT-DBL": {
    title: "VSR Ventures Learjet 45XR, Mumbai",
    reportType: "Final",
    eventDate: "2023-09-14",        // YYYY-MM-DD
    reportDate: "",                 // TODO: date printed on the report
    pdfUrl: ""                      // TODO: direct PDF link
  },
  "VT-ISV / AIC657": {
    title: "Runway incursion, Mumbai",  // TODO: confirm registrations on cover
    reportType: "Final",
    eventDate: "2024-06-08",
    reportDate: "",
    pdfUrl: ""
  },
  "VT-SSK": {
    title: "VSR Ventures Learjet, Baramati",
    reportType: "Preliminary (interim recommendations)",
    eventDate: "2026-01-28",
    reportDate: "2026-02-28",       // confirm against the PDF
    pdfUrl: ""
  }
};

/* ROW SCHEMA
   id         the report's own number, e.g. "VT-DBL 4.1"
   report     a key from REPORTS above
   addressee  "DGCA", "AAI", "Operator" ... (spell the same way every time)
   theme      pick one: Training, Oversight, Aerodrome, Weather, ATC,
              Procedures, Reporting, Maintenance
   text       the recommendation
   textType   "verbatim" or "summary"
   pdfPage    page number shown by your PDF viewer (number, not text)
   status     "not checked" | "evidence found" | "none found"
   evidenceUrl, evidenceNote   needed for "evidence found"
   checkedWhere, checkedOn     needed for "none found"
   draft      true = template row; not counted or exported. Delete when real.
*/
window.RECOMMENDATIONS = [
  {
    draft: true,
    id: "VT-DBL 0.0", report: "VT-DBL", addressee: "DGCA", theme: "Training",
    text: `Template row. Paste the recommendation here.`,
    textType: "verbatim", pdfPage: null,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    draft: true,
    id: "VT-ISV 0.0", report: "VT-ISV / AIC657", addressee: "AAI", theme: "ATC",
    text: `Template row for a "none found" result.`,
    textType: "summary", pdfPage: null,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Template: list the sites and search terms", checkedOn: "2026-12-13"
  },
  {
    draft: true,
    id: "VT-SSK 0.0", report: "VT-SSK", addressee: "DGCA", theme: "Aerodrome",
    text: `Template row for an "evidence found" result.`,
    textType: "verbatim", pdfPage: null,
    status: "evidence found",
    evidenceUrl: "https://example.com/replace-me",
    evidenceNote: "Template: what the document shows",
    checkedWhere: "", checkedOn: ""
  }
];