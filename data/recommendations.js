/* OpenSafetyRec data. Recommendations extracted and summarized from AAIB PDFs
   with AI assistance and spot-checked against the source documents.
   Use `backticks` for recommendation text so quotes and line breaks are safe. */

// One entry per report.
window.REPORTS = {
  "VT-DBL": {
    title: "VSR Ventures Learjet 45XR, Mumbai",
    reportType: "Final",
    eventDate: "2023-09-14",
    reportDate: "2026-10-16",   // publication date
    pdfUrl: "https://www.aaib.gov.in/Reports/2026/Accident/Final%20Investigation%20Report%20VTDBL.pdf"
  },
  "VT-ITD / VT-ISV": {
    title: "IndiGo A320 Airprox (IGO455 & IGO246), Bengaluru",
    reportType: "Final",
    eventDate: "2022-01-07",
    reportDate: "2022-02-17",   // date printed on sign-off page
    pdfUrl: "https://www.aaib.gov.in/Reports/2022/SeriousIncident/Serious%20Incident%20of%20Airprox%20between%20two%20A320%20aircraft%20VT-ITD%20(IGO455)%20and%20VT-ISV%20(IGO246).pdf"
  },
  "VT-SSK": {
    title: "VSR Ventures Learjet 45XR, Baramati (newspaper-hosted PDF copy)",
    reportType: "Preliminary (interim recommendations)",
    eventDate: "2026-01-28",
    reportDate: "2026-02-28",
    pdfUrl: "https://images.assettype.com/pudharinews/2026-02-28/1swa6ijz/Preliminary_Report_on_VT_SSK.pdf"
  }
};

window.RECOMMENDATIONS = [
  // =========================================================================
  // REPORT 1: VT-DBL (Mumbai, 14 Sep 2023 — Final Report, PDF pp. 45–46)
  // =========================================================================
  {
    id: "VT-DBL 4.1", report: "VT-DBL", addressee: "DGCA", theme: "Training",
    text: `Review recurrent IR/PPC skill-check requirements and consider amending item 3.8.1 so pilots practice recovery from a full stall or stall-warning activation in landing configuration as well as climb, cruise, and approach during every simulator session.`,
    textType: "summary", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for VT-DBL item 3.8.1 / stall recovery amendment. Report published 16 Oct 2026. DGCA's Feb 2026 measures for non-scheduled operators predate it and are not counted as follow-up to this item.",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.2", report: "VT-DBL", addressee: "DGCA", theme: "Oversight",
    text: `Conduct a one-time review of fixed-wing pilot training records—especially at non-scheduled and general aviation operators—to confirm every mandatory simulator exercise is completed.`,
    textType: "summary", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for VT-DBL NSOP pilot training record check. Report published 16 Oct 2026. DGCA's Feb 2026 measures for non-scheduled operators predate it and are not counted as follow-up to this item.",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.3", report: "VT-DBL", addressee: "DGCA", theme: "Training",
    text: `Direct non-scheduled and general aviation operators to put structured processes in place ensuring pilots complete all required emergency training and that training records are periodically verified for discrepancies.`,
    textType: "summary", pdfPage: 45,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.4", report: "VT-DBL", addressee: "DGCA", theme: "Procedures",
    text: `Direct NSOP and general aviation operators to enforce existing stabilized-approach procedures and reinforce that pilots must execute a go-around whenever an approach is unstable.`,
    textType: "summary", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for VT-DBL NSOP stabilized approach directive. Report published 16 Oct 2026. DGCA's Feb 2026 measures for non-scheduled operators predate it and are not counted as follow-up to this item.",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.5", report: "VT-DBL", addressee: "DGCA", theme: "Oversight",
    text: `Direct NSOP and general aviation operators to conduct substantive internal audits and check the effectiveness of those internal audits during regulatory surveillance.`,
    textType: "summary", pdfPage: 45,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.6", report: "VT-DBL", addressee: "DGCA", theme: "Training",
    text: `Direct NSOP and general aviation operators to strengthen CRM training, emphasizing assertive flight-parameter deviation callouts by the pilot monitoring during critical flight phases.`,
    textType: "summary", pdfPage: 45,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.7", report: "VT-DBL", addressee: "VSR Ventures", theme: "Procedures",
    text: `Reinforce to VSR Ventures flight crews that challenge-and-response checklists must be properly carried out by verifying aircraft settings and system configurations per SOP.`,
    textType: "summary", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search for public VSR Ventures checklist compliance notice linked to VT-DBL",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.8", report: "VT-DBL", addressee: "VSR Ventures", theme: "Maintenance",
    text: `Reinforce to VSR Ventures engineering and maintenance staff that technical and airframe logbooks must be maintained per procedure with all required entries recorded.`,
    textType: "summary", pdfPage: 46,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.9", report: "VT-DBL", addressee: "AAI", theme: "ATC",
    text: `Remind air traffic controllers to maintain prescribed wake-turbulence separation between aircraft in accordance with MATS-I procedures.`,
    textType: "summary", pdfPage: 46,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.10", report: "VT-DBL", addressee: "DGCA", theme: "Oversight",
    text: `Verify operator-submitted manuals to confirm they align with current regulatory requirements.`,
    textType: "summary", pdfPage: 46,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },

  // =========================================================================
  // REPORT 2: VT-ITD / VT-ISV (Bengaluru, 7 Jan 2022 — Final Report, PDF pp. 39–40)
  // =========================================================================
  {
    id: "BLR-2022 4.1.1", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `Ensure adequate air traffic controller staffing at ATS units for the types of operations conducted.`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.2", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `Review and redesign Standard Instrument Departures (SIDs) at Kempegowda International Airport, Bengaluru so they support independent instrument departures on parallel runways.`,
    textType: "summary", pdfPage: 39,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for KIA Bengaluru parallel-runway SID redesign linked to 2022 Airprox",
    checkedOn: "2026-12-13"
  },
  {
    id: "BLR-2022 4.1.3", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `Review airspace volumes where Short Term Conflict Alert (STCA) has been inhibited and take corrective action.`,
    textType: "summary", pdfPage: 39,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for Bengaluru STCA inhibited zone review",
    checkedOn: "2026-12-13"
  },
  {
    id: "BLR-2022 4.1.4", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Procedures",
    text: `Review tower, ground, and approach controller coordination procedures for segregated parallel-runway operations and establish an unambiguous comprehensive procedure.`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.5", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Procedures",
    text: `Create checklists for operating-mode transitions and evaluate automated alerts for TWR-1 and TWR-2 controllers if an aircraft uses a runway not permitted under the active mode.`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.6", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Training",
    text: `Provide Team Resource Management (TRM) training for air traffic controllers.`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.7", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Procedures",
    text: `Review watch handover/takeover (HOW/TOW) and on-watch/off-watch procedures during mode changes, runway changes, and active unusual events or incidents.`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.8", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Reporting",
    text: `Examine whether controllers face punitive action when reporting safety occurrences and promote a Just Culture encouraging honest-error reporting without fear of punishment.`,
    textType: "summary", pdfPage: 39,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for AAI Just Culture review linked to Feb 2022 Bengaluru Airprox",
    checkedOn: "2026-12-13"
  },
  {
    id: "BLR-2022 4.1.9", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Reporting",
    text: `Run a campaign educating controllers that preventive or remedial measures after an occurrence—including temporary restrictions on ATC rating privileges—are risk mitigations rather than punitive action.`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.10", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `Equip ATC units with background communication and ambient audio recording at controller workstations in line with ICAO Annex 11 (Ch. 3, para 3.3.3) and DGCA CAR Section 9 Series E Part 1 (para 3.3.4).`,
    textType: "summary", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.2.1", report: "VT-ITD / VT-ISV", addressee: "AAI / BIAL", theme: "Aerodrome",
    text: `Conduct a post-implementation review of segregated parallel-runway operations—inviting controllers experienced in parallel-runway operations at other Indian airports—to check new hazards, past hazards, and mitigation effectiveness.`,
    textType: "summary", pdfPage: 40,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.3.1", report: "VT-ITD / VT-ISV", addressee: "DGCA", theme: "Reporting",
    text: `Establish mechanisms to ensure AAI does not take punitive action against controllers reporting safety occurrences, supporting a Just Culture for honest-error reporting.`,
    textType: "summary", pdfPage: 40,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for DGCA non-punitive ATC reporting rule linked to Feb 2022 Airprox",
    checkedOn: "2026-12-13"
  },

  // =========================================================================
  // REPORT 3: VT-SSK (Baramati, 28 Jan 2026 — Preliminary Report, PDF pp. 17–18)
  // =========================================================================
  {
    id: "VT-SSK 12.1a", report: "VT-SSK", addressee: "DGCA", theme: "Weather",
    text: `Direct VFR operators flying to uncontrolled airfields to follow SOPs strictly, and direct airfield operators to allow flights (including non-scheduled, private, and charter) only when meteorological conditions meet DGCA criteria.`,
    textType: "summary", pdfPage: 17,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-SSK 12.2a", report: "VT-SSK", addressee: "DGCA", theme: "Oversight",
    text: `Direct organizations managing and maintaining uncontrolled airfields to uphold required operational safety standards, with compliance verified during audits and surveillance.`,
    textType: "summary", pdfPage: 17,
    status: "evidence found",
    evidenceUrl: "https://infra.economictimes.indiatimes.com/news/aviation/dgca-asks-operators-of-uncontrolled-airfields-to-review-operations-conditions-rectify-deficiencies/131815739",
    evidenceNote: "Related action, per a news report; it does not cite AAIB. On 11 June 2026, DGCA issued an advisory directing owners and operators of uncontrolled airstrips to review operations and maintain runway, marking, and fencing standards.",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-SSK 12.2b", report: "VT-SSK", addressee: "DGCA", theme: "Aerodrome",
    text: `Upgrade landing aids and basic meteorological facilities at uncontrolled airports handling substantial non-scheduled, charter, and VIP traffic alongside flying training.`,
    textType: "summary", pdfPage: 18,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-SSK 12.2c", report: "VT-SSK", addressee: "DGCA", theme: "Aerodrome",
    text: `Assess the feasibility of licensing these uncontrolled aerodromes to ensure safe, regulated flying operations.`,
    textType: "summary", pdfPage: 18,
    status: "evidence found",
    evidenceUrl: "https://infra.economictimes.indiatimes.com/news/aviation/dgca-asks-operators-of-uncontrolled-airfields-to-review-operations-conditions-rectify-deficiencies/131815739",
    evidenceNote: "Related action, per a news report; it does not cite AAIB. The 11 June 2026 DGCA advisory asked operators of regularly used uncontrolled airstrips to obtain an aerodrome licence.",
    checkedWhere: "", checkedOn: ""
  }
];