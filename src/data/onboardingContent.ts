export type AppModule = "downtime" | "plc_review" | "connected_factory" | "info";

export const ONBOARDING_STORAGE_KEY = "factory_insight_onboarding_state_v1";

export type OnboardingStatus = "completed" | "skipped" | "pending";

export interface OnboardingState {
  status: OnboardingStatus;
  updatedAt: string;
}

export interface OnboardingStep {
  id: string;
  label: string;
  title: string;
  description: string;
  highlights: string[];
  nextActionLabel: string;
  nextActionHint: string;
  icon: "layers" | "brain" | "clock" | "code" | "radio";
  targetModule?: AppModule;
}

export interface TargetUserCard {
  role: string;
  focus: string;
  outcome: string;
}

export interface WorkflowStep {
  step: string;
  title: string;
  detail: string;
  module: AppModule;
}

export interface ManualFigureId {
  id: "timeline-schematic" | "precursor-schematic" | "csv-pipeline" | "plc-audit-flow" | "scada-bridge";
  caption: string;
}

export interface ManualSection {
  id: string;
  number: string;
  title: string;
  summary: string;
  category: "Core Concepts" | "Workflows" | "Best Practices";
  steps?: string[];
  tips?: string[];
  codeExample?: {
    label: string;
    language: string;
    content: string;
  };
  figure?: ManualFigureId;
  relatedModule?: {
    label: string;
    module: AppModule;
  };
}

export interface FaqItem {
  id: string;
  category: "Getting Started" | "AI & Offline Mode" | "Data & CSV Ingestion" | "PLC Review & SCADA" | "Troubleshooting";
  question: string;
  answer: string;
}

/**
 * Editable onboarding stepper definitions.
 * Add, reorder, or refine steps here without changing component logic.
 */
export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    id: "welcome",
    label: "Welcome",
    title: "Diagnose Downtime Faster Across Disconnected Logs",
    description:
      "Factory Insight AI brings PLC alarms, operator shift notes, maintenance records, and production stops onto one synchronized timeline so teams can trace true root causes in minutes.",
    highlights: [
      "Unified Downtime Analyzer with 5-Whys synthesis",
      "IEC 61131-3 Structured Text safety and style reviewer",
      "Simulated OPC UA and MQTT Sparkplug B live telemetry bridge"
    ],
    nextActionLabel: "Next: Explore Scenarios & AI",
    nextActionHint: "You can revisit this guide anytime from Settings or Guide & Info.",
    icon: "layers",
    targetModule: "downtime"
  },
  {
    id: "root-cause",
    label: "Root Cause",
    title: "Load a Failure Scenario & Run 5-Whys Analysis",
    description:
      "Start with a preloaded industrial incident—Bottling Line Jam, Thermal Sealer Runaway, or Sorter Motor Overload—to inspect repeating alarms, ISA-18.2 anomalies, and early precursor signals.",
    highlights: [
      "Automatic precursor scanning (< 2m, < 5m, < 10m before stop)",
      "Statistical Z-score alert matrix against ISA-18.2 benchmarks",
      "Structured CAPA recommendations with confidence scores"
    ],
    nextActionLabel: "Next: Timeline & CSV Logs",
    nextActionHint: "Click Generate AI Root Cause Report inside the Downtime Analyzer.",
    icon: "brain",
    targetModule: "downtime"
  },
  {
    id: "timeline-ingestion",
    label: "Logs & Replay",
    title: "Replay Incidents Step-by-Step & Clean Custom Logs",
    description:
      "Use the interactive timeline scrubber to replay events sequentially with live severity gauges. Upload your own CSV or JSON exports via the background Web Worker parser with custom mapping rules.",
    highlights: [
      "Play, pause, scrub, and adjust playback speed (0.5x to 2.5x)",
      "Custom column headers, timezone offsets, and text substitutions",
      "One-click JSON export and print-ready incident preview"
    ],
    nextActionLabel: "Next: PLC Code Review",
    nextActionHint: "Open Ingestion Rules in the Data Hub table to normalize plant exports.",
    icon: "clock",
    targetModule: "downtime"
  },
  {
    id: "plc-review",
    label: "PLC Review",
    title: "Audit Structured Text for Safety & Naming Issues",
    description:
      "Upload or paste .st and .xml programs targeting Siemens S7-1500, Beckhoff TwinCAT 3, or Rockwell ControlLogix. Detect missing E-Stop interlocks, dead branches, and Hungarian notation deviations.",
    highlights: [
      "Preloaded presets highlighting real-world safety defects",
      "Static + AI audit scoring with line-level remediation advice",
      "Refactored code viewer with instant Copy and Load in Editor"
    ],
    nextActionLabel: "Next: SCADA Bridge & Roles",
    nextActionHint: "Switch to the PLC Code Review tab to test a sample safety audit.",
    icon: "code",
    targetModule: "plc_review"
  },
  {
    id: "connected-factory",
    label: "SCADA & Roles",
    title: "Simulate Live Polling & Role Permissions",
    description:
      "Test OPC UA address-space polling and MQTT Sparkplug B telemetry decoding directly into the live alarm stream. Adjust Admin, Analyst, or Viewer roles and access the full manual anytime.",
    highlights: [
      "Single or periodic OPC UA polling with live event terminal",
      "Decoded Sparkplug B metrics for vibration, current, and sensors",
      "Full documentation, workflows, and FAQ inside Guide & Info"
    ],
    nextActionLabel: "Get Started",
    nextActionHint: "Completing this tour opens your workspace and remembers your preference.",
    icon: "radio",
    targetModule: "downtime"
  }
];

/**
 * Editable Overview tab content for the About / Information page.
 */
export const OVERVIEW_CONTENT = {
  headline: "Cross-System Downtime Diagnostics, Built for Shopfloor Reality",
  intro:
    "Factory Insight AI is a full-stack manufacturing analytics workspace that unifies PLC alarm registers, human operator observations, maintenance work orders, and production stop events. It turns fragmented post-incident logs into structured, blame-free 5-Whys investigations—alongside pre-commissioning PLC code auditing and simulated SCADA telemetry bridges.",
  problemSolved: [
    "Unaligned logs live in separate silos—SCADA historians, shift handover sheets, and CMMS tickets—making correlation slow and error-prone.",
    "Chattering or repeated micro-alarms obscure early warning signatures that happen minutes before a hard emergency stop.",
    "Handover gaps during shift transitions compound response lag and lead to unrecorded temporary bypasses.",
    "Manual Structured Text reviews miss unlatched safety interlocks, permanent debug flags, and naming drift before commissioning."
  ],
  targetUsers: [
    {
      role: "Reliability Engineers",
      focus: "Recurring stoppages & failure modes",
      outcome: "Isolate pre-stop precursor alarms (< 2m, < 5m, < 10m) and track severity anomalies against ISA-18.2 baselines."
    },
    {
      role: "Maintenance Managers",
      focus: "Work order prioritization",
      outcome: "Generate actionable Immediate, Corrective, and Preventive (CAPA) checklists with clear component ownership."
    },
    {
      role: "Controls & Automation Engineers",
      focus: "PLC logic safety & standards",
      outcome: "Audit Siemens, Beckhoff, and Rockwell Structured Text for IEC 61131-3 conventions and fail-safe interlocks."
    },
    {
      role: "Shift Supervisors & Operators",
      focus: "Clean handovers & pacing",
      outcome: "Replay incidents minute-by-minute and identify handover fatigue windows without decoding raw hex registers."
    }
  ] as TargetUserCard[],
  howItWorks: [
    {
      step: "01",
      title: "Load or Ingest Events",
      detail: "Choose a pre-populated industrial scenario, upload CSV/JSON logs, or stream simulated OPC UA alarms into the active workspace.",
      module: "downtime"
    },
    {
      step: "02",
      title: "Align & Detect Precursors",
      detail: "Every timestamp is normalized to UTC, plotted in downsampled charts, scanned for ISA-18.2 anomalies, and sorted against stop windows.",
      module: "downtime"
    },
    {
      step: "03",
      title: "Synthesize Root Cause",
      detail: "Run the AI 5-Whys report (or automatic offline heuristic engine) to trace causal chains, confidence scores, and CAPA actions.",
      module: "downtime"
    },
    {
      step: "04",
      title: "Harden Controls & Telemetry",
      detail: "Validate updated PLC logic in PLC Code Review and verify live register behavior inside the SCADA / Live Bridge simulator.",
      module: "plc_review"
    }
  ] as WorkflowStep[],
  valuePoints: [
    {
      title: "Faster Correlation",
      description: "Eliminates manual spreadsheet merging by lining up machine alarms, operator notes, and repair events on one relative timeline."
    },
    {
      title: "Works With or Without an API Key",
      description: "Live Gemini generation runs through a server-side proxy when configured; otherwise deterministic offline heuristics keep every module usable."
    },
    {
      title: "Blame-Free Operational Focus",
      description: "Links system conditions (sticky sensors, failed SSRs, low gearbox oil) with handover context to improve processes rather than blame individuals."
    },
    {
      title: "Single-Session Privacy & Speed",
      description: "CSV parsing runs off-thread inside a browser Web Worker, and charts downsample streams above 1,000 alarms to preserve responsive interaction."
    }
  ]
};

/**
 * Editable Detailed Manual sections for Tab 2.
 */
export const MANUAL_SECTIONS: ManualSection[] = [
  {
    id: "getting-started",
    number: "01",
    title: "Core Concepts & Workspace Layout",
    summary:
      "The application is organized into three operational modules plus this Guide & Info hub. Your top bar also exposes your active role indicator and Settings for replaying onboarding or switching workspace permissions.",
    category: "Core Concepts",
    steps: [
      "Start on Downtime Analyzer: the Bottling Line scenario loads automatically so you can explore charts, precursors, and timeline replay immediately.",
      "Review the AI key banner (shown only when GEMINI_API_KEY is unset). Dismiss it anytime—all offline analytics and heuristic audits remain active.",
      "Use the top navigation switcher to move between Downtime Analyzer, PLC Code Review, SCADA / Live Bridge, and Guide & Info.",
      "Open Settings (gear icon in the header) to inspect AI status, switch simulated RBAC roles, or reset and replay the onboarding tour."
    ],
    tips: [
      "Your working datasets are held in client-side session memory so you can experiment freely. Click Reset All Logs before uploading a fresh incident.",
      "Generated 5-Whys reports are cached in localStorage keyed by a dataset hash so revisiting a scenario avoids duplicate API calls."
    ]
  },
  {
    id: "downtime-workflow",
    number: "02",
    title: "Downtime Root Cause & 5-Whys Workflow",
    summary:
      "Correlate hardware faults, human observations, and maintenance fixes to distinguish surface alarms from the physical root cause.",
    category: "Workflows",
    steps: [
      "In Active Industrial Scenarios, select one of the three reference incidents (Bottling Line Feed Jam, Thermal Sealer Runaway, or Sorter Conveyor Motor Overload).",
      "Inspect the AI Root Cause Report panel and click Generate AI Root Cause Report. Wait for the phased analysis to finish.",
      "Review the Executive Summary, sequential 5-Whys chain, Likely Causes with evidence citations, and recommended CAPA actions grouped by owner.",
      "Check the Charts panel for Top 5 Repeating PLC Alarms, Severity Distribution, and 8-Hour Shift Availability. If an ISA-18.2 Statistical Anomaly Alert appears, click Inspect Deviation to compare against baseline limits.",
      "Scroll to Precursor Detection to view alarms fired < 2m, < 5m, and < 10m before the stoppage start time, alongside the Shift-Change Transition Fatigue Predictor."
    ],
    figure: {
      id: "precursor-schematic",
      caption: "Figure 1. Precursor time windows isolate warning chatter immediately preceding a production stop event."
    },
    tips: [
      "Look for WARNING tags like manual bypasses or PID saturation in the < 10m window—they frequently precede the CRITICAL trip that actually halted the line.",
      "Shift transitions at 06:00, 14:00, and 22:00 UTC are checked against stop start times to highlight handover proximity risk."
    ],
    relatedModule: {
      label: "Open Downtime Analyzer",
      module: "downtime"
    }
  },
  {
    id: "timeline-replay",
    number: "03",
    title: "Chronological Timeline & Interactive Replay",
    summary:
      "Step through an incident event-by-event with synchronized clocks, severity ratios, and stream counters to reconstruct what happened on the floor.",
    category: "Workflows",
    steps: [
      "Open the Sequence-of-Events Timeline section below Precursor Detection.",
      "Click Play Replay to advance chronologically through combined PLC, Operator, Maintenance, and Stop records.",
      "Adjust playback speed between 0.5x, 1x, and 2.5x, or drag the Live Sequence Playback slider directly to a specific step.",
      "Monitor the four synchronized gauges: Active Event Clock, Threat Severity Ratio, Accumulated Streams, and Last Trigger Source.",
      "Click Show All Logs to restore the full sequence, or use Export JSON and Print Preview to archive the aligned incident report."
    ],
    figure: {
      id: "timeline-schematic",
      caption: "Figure 2. Unified timeline merges four heterogeneous event streams into one ISO-8601 UTC sequence."
    },
    tips: [
      "Use 0.5x speed during shift debriefings so operators and technicians can discuss each transition together."
    ]
  },
  {
    id: "csv-ingestion",
    number: "04",
    title: "Uploading & Cleaning Custom CSV / JSON Logs",
    summary:
      "Bring your own machine exports into the Data Hub. Parsing runs in a browser Web Worker to avoid freezing the UI on large files.",
    category: "Workflows",
    steps: [
      "Scroll to the Diagnostics Data Hub and click Ingestion Rules before uploading if your headers or timezones differ from defaults.",
      "Configure optional Custom Column Mapping (Tag, Message, Timestamp), Timezone Correction offset (hours relative to UTC), and Search/Replace value substitutions.",
      "Drag and drop a .csv or .json file onto Upload CSV / JSON Log (or click to browse).",
      "The parser auto-detects the target tab (PLC Alarms, Operator Logs, Maintenance Events, or Production Stops) based on recognized column names.",
      "Use the manual add forms inside each tab to append field observations, or remove noisy rows directly from the table."
    ],
    figure: {
      id: "csv-pipeline",
      caption: "Figure 3. Client-side Web Worker normalizes custom headers, timezones, and cryptic codes before state hydration."
    },
    codeExample: {
      label: "Recommended PLC Alarm CSV Schema",
      language: "csv",
      content: `timestamp,tag,message,severity
2026-07-04T02:08:12Z,PE_402_BACKUP,Downstream Photo-Eye Blocked - High,WARNING
2026-07-04T02:14:20Z,MTR_CURR_HIGH,Infeed Drive Motor Amperage > 15A,WARNING
2026-07-04T02:15:00Z,SAFETY_CURTAIN_B,Light Curtain B Violated - E-Stop,CRITICAL`
    },
    tips: [
      "Always verify timezone offsets when mixing local HMI exports with UTC historian timestamps—misaligned offsets distort precursor calculations.",
      "Avoid invalid regular expression syntax in Search String (such as unclosed brackets). Plain literal codes like ERR_SYS_1 work safely."
    ]
  },
  {
    id: "plc-code-review",
    number: "05",
    title: "IEC 61131-3 PLC Code Review & Safety Audit",
    summary:
      "Screen Structured Text (ST) or PLCopen XML blocks for missing hardware safety interlocks, dead code branches, and naming inconsistencies before deploying to a controller.",
    category: "Workflows",
    steps: [
      "Open the PLC Code Review module from the top navigation bar.",
      "Pick a vendor preset (Siemens S7-1500, Beckhoff TwinCAT 3, or Rockwell ControlLogix 5580) or click Upload .ST / .XML to inspect your own file.",
      "Edit code directly inside the Structured Text Editor if needed, then click Run AI Safety Audit.",
      "Inspect findings categorized by severity (CRITICAL, WARNING, INFO) with line references, rule names, and concrete remediation snippets.",
      "Switch to Refactored ST Code to inspect the corrected output, then click Copy Code or Load in Editor to re-verify your changes."
    ],
    figure: {
      id: "plc-audit-flow",
      caption: "Figure 4. Pre-commissioning audit checks safety interlocks, reachability, and Hungarian notation before returning refactored ST."
    },
    codeExample: {
      label: "IEC 61131-3 Naming Convention Reference (Hungarian Prefixes)",
      language: "iecst",
      content: `VAR
    bStartCmd       : BOOL;   // b = Boolean
    nCycleCount     : INT;    // n / i = Integer
    fMotorSpeed     : REAL;   // f / r = Real / Float
    tDebounceDelay  : TIME;   // t = Time duration
    g_bEStopOk      : BOOL;   // g_ = Global variable
END_VAR`
    },
    tips: [
      "Never leave hardcoded bypass flags (e.g., debug_bypass := TRUE) in production blocks—they disable downstream safety logic silently.",
      "Pair software checks with formal safety validation on certified hardware; this tool is a pre-commissioning review assistant."
    ],
    relatedModule: {
      label: "Open PLC Code Review",
      module: "plc_review"
    }
  },
  {
    id: "scada-bridge",
    number: "06",
    title: "SCADA / Live Bridge (OPC UA, MQTT & RBAC)",
    summary:
      "Preview live hardware register polling and Sparkplug B payload decoding in a safe, sandboxed simulation environment with switchable workspace roles.",
    category: "Core Concepts",
    steps: [
      "Open SCADA / Live Bridge in the top navigation bar.",
      "In OPC UA Bridge, check the nodes you want to poll, choose a polling cycle (1.0s, 3.0s, or 5.0s), and click Start Live Polling or Single Poll Trigger.",
      "When simulated values cross warning thresholds (such as high motor current or bearing vibration), alarms are logged in the diagnostic terminal and injected directly into the Downtime Analyzer stream.",
      "Switch to MQTT Sparkplug B to observe live decoded telemetry packets (current, vibration RMS, line speed, photo-eye states) and customize the subscribed topic string.",
      "Use Role Access (also available in Settings) to preview permission boundaries between Admin / Lead, Reliability Analyst, and Shopfloor Viewer."
    ],
    figure: {
      id: "scada-bridge",
      caption: "Figure 5. Simulated OPC UA and Sparkplug B streams feed live events safely without touching physical plant networks."
    },
    tips: [
      "OPC UA and MQTT endpoints run purely in software simulation—no raw TCP sockets are opened to live factory equipment."
    ],
    relatedModule: {
      label: "Open SCADA / Live Bridge",
      module: "connected_factory"
    }
  },
  {
    id: "best-practices",
    number: "07",
    title: "Best Practices & Getting the Most Value",
    summary:
      "Consistent log hygiene and structured reviews yield sharper root cause reports and faster continuous improvement cycles.",
    category: "Best Practices",
    steps: [
      "Capture brief operator context immediately after a stop—even a one-line note about unusual sounds, odor, or residue often unlocks the physical cause.",
      "Standardize timestamps to UTC across SCADA, PLC, and CMMS exports before aligning incidents.",
      "Focus on recurring WARNING bursts before CRITICAL trips; tuning one chattering sensor frequently prevents multiple downstream emergency stops.",
      "Archive every completed investigation with Export JSON or Print Preview so future shifts can compare repeat failure patterns."
    ],
    tips: [
      "Charts automatically downsample arrays exceeding 1,000 alarms to stay smooth at 60fps while retaining representative peaks.",
      "Keep shift debriefs focused on systems, interlocks, and maintenance intervals—not blaming individual operators."
    ]
  }
];

/**
 * Editable FAQ entries grouped by category for Tab 3.
 */
export const FAQ_CATEGORIES = [
  "Getting Started",
  "AI & Offline Mode",
  "Data & CSV Ingestion",
  "PLC Review & SCADA",
  "Troubleshooting"
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: "faq-replay-tour",
    category: "Getting Started",
    question: "How do I replay the onboarding tour after completing or skipping it?",
    answer:
      "Click the Settings (gear) icon in the top header and press Reset & Replay Tour, or click Replay Onboarding Tour on the Guide & Info page. Your completion state is saved in browser localStorage so returning visits stay uncluttered until reset."
  },
  {
    id: "faq-save-data",
    category: "Getting Started",
    question: "Does the app save my uploaded logs if I refresh the browser?",
    answer:
      "Uploaded logs and manual edits live in active session memory and reset on a full page refresh (cached 5-Whys reports and onboarding preferences persist in localStorage). Use Export JSON inside the Timeline section to keep a permanent copy of any aligned investigation."
  },
  {
    id: "faq-roles",
    category: "Getting Started",
    question: "What do the Admin, Analyst, and Viewer roles control?",
    answer:
      "The role switcher models a Role-Based Access Control (RBAC) permission matrix: Admin has full configuration and ingestion control, Analyst can run reports and inspect telemetry, and Viewer represents read-only shopfloor access. You can switch roles from Settings or inside SCADA / Live Bridge."
  },
  {
    id: "faq-no-key",
    category: "AI & Offline Mode",
    question: "Do I need a GEMINI_API_KEY to use Factory Insight AI?",
    answer:
      "No. When GEMINI_API_KEY is not configured in the server environment, both /api/analyze and /api/plc-review automatically fall back to built-in deterministic heuristic engines. You can explore every scenario, chart, timeline, precursor scan, and audit offline."
  },
  {
    id: "faq-key-security",
    category: "AI & Offline Mode",
    question: "Where is the Gemini API key stored and is it exposed to the browser?",
    answer:
      "The key is read exclusively on the Node.js Express backend via process.env.GEMINI_API_KEY. It is never prefixed with VITE_ and never sent to client responses or bundled into frontend JavaScript."
  },
  {
    id: "faq-report-cache",
    category: "AI & Offline Mode",
    question: "Why did my root cause report appear instantly without calling the API again?",
    answer:
      "Completed reports are cached in localStorage using a hash of the active alarm, operator, maintenance, and stop IDs and timestamps. Modifying the dataset automatically invalidates the cache key for that new combination."
  },
  {
    id: "faq-csv-format",
    category: "Data & CSV Ingestion",
    question: "Which file formats and column headers are supported for upload?",
    answer:
      "You can upload .csv and .json files up to 10MB. Standard headers like tag/message/severity/timestamp (PLC), operator/observation (Operator Logs), technician/action (Maintenance), and start/end/duration (Stops) are detected automatically. Use Ingestion Rules to map non-standard headers."
  },
  {
    id: "faq-timezone",
    category: "Data & CSV Ingestion",
    question: "How do I fix timestamps if my machine logs are in local time instead of UTC?",
    answer:
      "Open Ingestion Rules in the Diagnostics Data Hub before uploading your file and select the appropriate Hour Offset Adjustment (for example, -5 for EST/EDT or +1 for CET). Every uploaded timestamp is normalized to UTC ISO format during ingestion."
  },
  {
    id: "faq-large-files",
    category: "Data & CSV Ingestion",
    question: "Will uploading thousands of PLC alarm rows freeze the browser?",
    answer:
      "File parsing is offloaded to a browser Web Worker with a safe main-thread fallback, and the Recharts dashboard automatically downsamples arrays larger than 1,000 alarms using decimateAlarms to maintain smooth rendering."
  },
  {
    id: "faq-plc-formats",
    category: "PLC Review & SCADA",
    question: "What PLC code formats and controllers does the reviewer support?",
    answer:
      "The uploader accepts .st, .xml, .exp, and .txt files and includes preloaded presets for Siemens S7-1500 (TIA Portal), Beckhoff TwinCAT 3, and Rockwell ControlLogix 5580. Findings target IEC 61131-3 naming conventions, dead code, and hardware safety interlocks."
  },
  {
    id: "faq-live-hardware",
    category: "PLC Review & SCADA",
    question: "Does the OPC UA or MQTT bridge connect to physical factory equipment?",
    answer:
      "No. Both the OPC UA server (/api/opcua/nodes, /api/opcua/poll) and the MQTT Sparkplug B stream are sandboxed software simulations. They generate realistic industrial fluctuations safely without opening raw TCP sockets to plant networks."
  },
  {
    id: "faq-anomaly-badge",
    category: "Troubleshooting",
    question: "Why is the Statistical Anomaly Alert banner showing on the charts?",
    answer:
      "The banner flags streams that deviate from ISA-18.2 benchmark thresholds: critical alarm ratio above 25% (or 2+ critical alarms), burst velocity exceeding 3.5 alarms per 10 minutes, or a single tag exceeding 40% of total alarms. Click Inspect Deviation to see the exact numbers."
  },
  {
    id: "faq-regex-error",
    category: "Troubleshooting",
    question: "What should I do if a value substitution rule doesn't replace text as expected?",
    answer:
      "Verify that both Search String and Replace with Description fields are filled before uploading your CSV (rules apply during import, not retroactively). If your pattern uses special regex characters like brackets, escape them or enter plain literal text."
  },
  {
    id: "faq-empty-timeline",
    category: "Troubleshooting",
    question: "My timeline or precursor scanner says there are no events—how do I reset?",
    answer:
      "Click any scenario card inside Active Industrial Scenarios to reload a complete dataset (including production stops, which the Precursor Detection engine requires to compute < 2m, < 5m, and < 10m windows)."
  }
];
