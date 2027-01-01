const work=[
  [
    "JDE Report Manager",
    "React · TypeScript · Node.js · SQLite",
    "Run JD Edwards reports and preview the resulting PDFs from a single dashboard.",
    "A consultant needs to submit a report, check its progress and retrieve the output. I connected those steps through the JD Edwards Application Interface Services (AIS) API.",
    "The backend validates report names and versions, keeps sessions on the server and records each job in SQLite. The dashboard limits history to jobs submitted by the signed-in user.",
    "I tested session handling and request validation, and verified that the AIS server supported report services."
  ],
  [
    "DebugAI",
    "Python · Flask · React · Groq API",
    "Check Python syntax, explore possible logic errors and ask follow-up questions.",
    "A beginner can fix a syntax error and still get the wrong result. I separated errors that Python can confirm from issues that require understanding the intended behaviour.",
    "The React editor sends snippets to Flask for syntax and static checks. The AI layer suggests possible logic issues and answers follow-up questions.",
    "The first version limits input to 100 lines. I added rate limits and a fallback message when the AI service is unavailable."
  ],
  [
    "Employee Enquiry",
    "EnterpriseOne · FDA · Event Rules",
    "Search and update employee records across 12 tabs using four reusable subforms.",
    "Work experience, qualifications, family details and languages each need several rows linked to the same employee.",
    "I designed five custom tables and five Business Views. Event Rules populate employee codes, line numbers and audit fields while reusable subforms handle the related records.",
    "I tested record retrieval, navigation and updates, including whether reopening an employee displayed the saved details."
  ],
  [
    "AIS Observability",
    "Prototype · TypeScript · REST APIs",
    "Explore orchestration performance and investigate failures in a read-only dashboard.",
    "A slow orchestration and a failed request need different investigations. This prototype brings performance records and recorded exceptions into one view.",
    "I queried the JD Edwards monitoring tables through AIS and separated performance metrics from exceptions.",
    "I verified authentication and sample queries against both tables. The prototype only covers activity captured by those sources."
  ]
]