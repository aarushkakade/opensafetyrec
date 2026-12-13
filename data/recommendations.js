/* OpenSafetyRec data. Every row is checked against the official AAIB PDFs.
   Use `backticks` for recommendation text so quotes and line breaks are safe. */

// One entry per report. Filled from the report covers and sign-off pages.
window.REPORTS = {
  "VT-DBL": {
    title: "VSR Ventures Learjet 45XR, Mumbai",
    reportType: "Final",
    eventDate: "2023-09-14",
    reportDate: "",                 // Not printed inside the PDF; add AAIB publish date if verified
    pdfUrl: ""                      // Paste direct aaib.gov.in PDF link if available
  },
  "VT-ITD / VT-ISV": {
    title: "IndiGo A320 Airprox (IGO455 & IGO246), Bengaluru",
    reportType: "Final",
    eventDate: "2022-01-07",
    reportDate: "2022-02-17",
    pdfUrl: ""                      // Paste direct aaib.gov.in PDF link if available
  },
  "VT-SSK": {
    title: "VSR Ventures Learjet 45XR, Baramati",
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
    text: `DGCA may re-look into the training requirements for re-current training as per the Performa for IR/PPC/skill check and consider amending the item 3.8.1 to include stall recovery in landing configuration also i.e. the pilots during each simulator training shall undergo training exercise of "recovery from a full stall, or after activation of the stall warning device in climb, cruise, approach and landing configurations."`,
    textType: "verbatim", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for VT-DBL item 3.8.1 / stall recovery amendment",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.2", report: "VT-DBL", addressee: "DGCA", theme: "Oversight",
    text: `DGCA may carry out one time check of all the training records of fixed wing pilots specially for Non-Scheduled/General Aviation organizations to verify whether all mandatory exercises are carried out during each simulator training.`,
    textType: "verbatim", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for VT-DBL NSOP pilot training record check",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.3", report: "VT-DBL", addressee: "DGCA", theme: "Training",
    text: `DGCA may issue specific directions as deemed fit to all Non-Scheduled/General Aviation operators to develop specific methodologies to ensure that the pilots undergo all the mandatory training including critical emergencies as per laid down regulatory requirements. Further, these methodologies should also include verification of the training records of the pilots from time to time to ensure there are no discrepancies in the trainings undergone by the pilots.`,
    textType: "verbatim", pdfPage: 45,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.4", report: "VT-DBL", addressee: "DGCA", theme: "Procedures",
    text: `DGCA may issue specific direction to all NSOP/General Aviation (GA) operators to strictly adhere to the laid down procedures wherein the pilots are sensitized to carry out a go-around during any time of the approach if it is not stabilized.`,
    textType: "verbatim", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for VT-DBL NSOP stabilized approach directive",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.5", report: "VT-DBL", addressee: "DGCA", theme: "Oversight",
    text: `DGCA may issue specific directions to all NSOP/GA operators to ensure that the internal audits are carried out in true letter and spirit. The effectiveness of the internal audits may be checked during the audits/surveillance of these organisations.`,
    textType: "verbatim", pdfPage: 45,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.6", report: "VT-DBL", addressee: "DGCA", theme: "Training",
    text: `DGCA may issue specific direction to all NSOP/GA Operators to enhance crew resource management training and emphasising the requirement of flight crew assertiveness of callout(s) to be made by the pilot monitoring, when there is any deviation from the flight parameters particularly during critical phases of flight.`,
    textType: "verbatim", pdfPage: 45,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.7", report: "VT-DBL", addressee: "VSR Ventures", theme: "Procedures",
    text: `M/s VSR Ventures may sensitize their pilots to ensure that cockpit crew carry out proper challenge-and-response checklists by verifying the settings and ensuring all systems are properly configured for safe operations as per the SOP.`,
    textType: "verbatim", pdfPage: 45,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search for public VSR Ventures checklist compliance notice linked to VT-DBL",
    checkedOn: "2026-12-13"
  },
  {
    id: "VT-DBL 4.8", report: "VT-DBL", addressee: "VSR Ventures", theme: "Maintenance",
    text: `M/s VSR Ventures may sensitize their maintenance/engineering personnel to maintain the aircraft documents such as technical log books, airframe log-books as per the laid down procedures in order to ensure that all entries are recorded without fail.`,
    textType: "verbatim", pdfPage: 46,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.9", report: "VT-DBL", addressee: "AAI", theme: "ATC",
    text: `AAI may sensitize their controllers to maintain the required separation between the aircraft to mitigate wake turbulence as per the laid down procedures in MATS-I.`,
    textType: "verbatim", pdfPage: 46,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-DBL 4.10", report: "VT-DBL", addressee: "DGCA", theme: "Oversight",
    text: `DGCA may verify the manuals submitted by the operators to ensure that these are in line with the existing regulations.`,
    textType: "verbatim", pdfPage: 46,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },

  // =========================================================================
  // REPORT 2: VT-ITD / VT-ISV (Bengaluru, 7 Jan 2022 — Final Report, PDF pp. 39–40)
  // =========================================================================
  {
    id: "BLR-2022 4.1.1", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `It is recommended that AAI should take appropriate action to ensure availability of adequate number of air traffic controllers for the type of operation involved at various ATS stations.`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.2", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `It is recommended that AAI should review the design of SIDs for different runways at KIA Bengaluru and design SIDs which may be suitable for independent instrument departures on parallel instrument runways.`,
    textType: "verbatim", pdfPage: 39,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for KIA Bengaluru parallel-runway SID redesign linked to 2022 Airprox",
    checkedOn: "2026-12-13"
  },
  {
    id: "BLR-2022 4.1.3", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `It is recommended that AAI should review the airspace in which STCA have been inhibited and take appropriate action.`,
    textType: "verbatim", pdfPage: 39,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for Bengaluru STCA inhibited zone review",
    checkedOn: "2026-12-13"
  },
  {
    id: "BLR-2022 4.1.4", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Procedures",
    text: `It is recommended that AAI should review the coordination procedures between aerodrome controllers/ground controllers/ approach controllers for safe and efficient management of segregated operations on parallel runways and prepare a comprehensive coordination procedure without any ambiguity.`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.5", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Procedures",
    text: `It is recommended that AAI should prepare checklists when there is change from one mode of operations to other mode of operations. In order to safeguard against any possibility of human error while using manual checklist, AAI should explore a feasibility of technical solution in which alerts are generated to aerodrome controllers (TWR-1 and TWR-2) when an aircraft taking-off from or landing on a runway which is not permitted in a particular mode of operations and implement such technological solutions if feasible.`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.6", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Training",
    text: `It is recommended that AAI should take appropriate action to train the air traffic controllers in Team Resource Management (TRM).`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.7", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Procedures",
    text: `It is recommended that AAI should review the hand-over watch (HOW) /take-over watch (TOW) and on-watch/off-watch procedures during transition from one mode of operations to other mode of operations, runway changes and also during the period when some unusual event or incident is taking place.`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.8", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Reporting",
    text: `It is recommended that AAI should examine whether any punitive action is taken when an air traffic controller reports any safety occurrence. Appropriate action may be taken for promoting a "Just Culture" in which the air traffic controllers are encouraged to report their honest errors without fear of any punitive action.`,
    textType: "verbatim", pdfPage: 39,
    status: "none found",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "Web search across dgca.gov.in, pib.gov.in, and aviation news for AAI Just Culture review linked to Feb 2022 Bengaluru Airprox",
    checkedOn: "2026-12-13"
  },
  {
    id: "BLR-2022 4.1.9", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "Reporting",
    text: `It is recommended that AAI should also conduct a campaign educating air traffic controllers not to perceive a preventive, corrective or remedial action taken after a safety occurrence as a punitive action. Sometimes, preventive, corrective or remedial actions may entail restricting, limiting or preventing the exercise of privileges of an ATC Rating which are necessary to prevent or minimize the exposure to an unmitigated safety risk.`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.1.10", report: "VT-ITD / VT-ISV", addressee: "AAI", theme: "ATC",
    text: `It is recommended that AAI should implement the recommendation as given in para 3.3.3 of Chapter 3 of ICAO Annex 11 (Air Traffic Services) and para 3.3.4 of DGCA CAR Section 9 Series E Part 1 on equipage of Air Traffic control units with devices that record background communication and the aural environment at air traffic controller work stations.`,
    textType: "verbatim", pdfPage: 39,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.2.1", report: "VT-ITD / VT-ISV", addressee: "AAI / BIAL", theme: "Aerodrome",
    text: `It is recommended that AAI and BIAL should carry out a post implementation review of segregated mode of operations for identification of new hazards if any, status of past hazards and also checking the effectiveness of risk mitigators which were placed after previous safety assessments. During such review, it is recommended that the air traffic controller(s) who have vast experience of operations on parallel /near parallel runway operations at any other airport in India, may be invited to participate.`,
    textType: "verbatim", pdfPage: 40,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "BLR-2022 4.3.1", report: "VT-ITD / VT-ISV", addressee: "DGCA", theme: "Reporting",
    text: `It is recommended that DGCA should formulate means to ensure that AAI does not take any punitive action when an air traffic controller reports any safety occurrence. This will help in promoting "Just Culture" in which the reporting of honest errors is encouraged without fear of any punitive action.`,
    textType: "verbatim", pdfPage: 40,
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
    text: `It is recommended that DGCA may issue necessary directions to all operators operating VFR flights to uncontrolled airfields to strictly adhere to the laid down standard operating procedures. Further, necessary directions may also be issued to all the aerodrome operators/organizations responsible for handling the aerodrome services at the uncontrolled airfields to ensure that the flying operations (including Non-scheduled/Private/Charter operations) in the airfield is allowed only when the prevailing MET conditions are within the criteria laid down in the relevant DGCA regulations.`,
    textType: "verbatim", pdfPage: 17,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-SSK 12.2a", report: "VT-SSK", addressee: "DGCA", theme: "Oversight",
    text: `It is recommended that, DGCA may issue specific directions to all the stakeholders responsible to manage and maintain the uncontrolled airfields to ensure that required safety standards are maintained at the airport for safe aircraft operations. Compliance of the same may be checked during audit/surveillance.`,
    textType: "verbatim", pdfPage: 17,
    status: "evidence found",
    evidenceUrl: "https://infra.economictimes.indiatimes.com/news/aviation/dgca-asks-operators-of-uncontrolled-airfields-to-review-operations-conditions-rectify-deficiencies/131815739",
    evidenceNote: "On 11 June 2026, DGCA issued an advisory directing owners and operators of uncontrolled airstrips to review operations and maintain runway, marking, and fencing standards.",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-SSK 12.2b", report: "VT-SSK", addressee: "DGCA", theme: "Aerodrome",
    text: `It is recommended that DGCA may take necessary measures to enhance the landing aids along with basic MET facility at these airports to cater for large number of Non-Scheduled/chartered flying (including VIP flights) being carried out at these airports apart from flying training activities.`,
    textType: "verbatim", pdfPage: 18,
    status: "not checked",
    evidenceUrl: "", evidenceNote: "",
    checkedWhere: "", checkedOn: ""
  },
  {
    id: "VT-SSK 12.2c", report: "VT-SSK", addressee: "DGCA", theme: "Aerodrome",
    text: `It is recommended that DGCA may check the feasibility of licensing these aerodromes for conduct of safe and regulated flying operations.`,
    textType: "verbatim", pdfPage: 18,
    status: "evidence found",
    evidenceUrl: "https://infra.economictimes.indiatimes.com/news/aviation/dgca-asks-operators-of-uncontrolled-airfields-to-review-operations-conditions-rectify-deficiencies/131815739",
    evidenceNote: "The 11 June 2026 DGCA advisory directed regularly used uncontrolled airstrips to apply for an aerodrome licence.",
    checkedWhere: "", checkedOn: ""
  }
];