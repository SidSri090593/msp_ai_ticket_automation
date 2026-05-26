import express from "express";

const app = express();
const PORT = Number(process.env.API_PORT || 4000);

app.use(express.json());

const companies = {
  "Cloud Hybrid Demo Client": {
    name: "Cloud Hybrid Demo Client",
    siteName: "Sydney HQ",
    addressLine1: "Level 12, 100 Market Street",
    addressLine2: "Suite 1204",
    city: "Sydney",
    state: "NSW",
    zip: "2000",
    country: "Australia"
  },
  "Northwind Dental": {
    name: "Northwind Dental",
    siteName: "Parramatta Clinic",
    addressLine1: "42 George Street",
    addressLine2: "Building B",
    city: "Parramatta",
    state: "NSW",
    zip: "2150",
    country: "Australia"
  },
  "Contoso Legal": {
    name: "Contoso Legal",
    siteName: "Melbourne Office",
    addressLine1: "525 Collins Street",
    addressLine2: "Level 8",
    city: "Melbourne",
    state: "VIC",
    zip: "3000",
    country: "Australia"
  }
};

let tickets = [
  {
    id: "SR-104216",
    summary: "re-allocate a user license",
    company: "Cloud Hybrid Demo Client",
    contact: "Priya Raman",
    priority: "Medium",
    status: "New",
    board: "Triage",
    type: "MUST CHANGE",
    subtype: "Microsoft 365",
    item: "License",
    initialDescription: "re-allocate a user license",
    internalNotes: ["Ticket created from customer portal.", "No approval evidence attached yet."],
    attachments: [],
    activity: [{ id: "ACT-1", actor: "System", timestamp: "Today 09:18", message: "Ticket created on Triage board." }]
  },
  {
    id: "SR-104217",
    summary: "User cannot complete MFA challenge",
    company: "Northwind Dental",
    contact: "Amelia Chen",
    priority: "High",
    status: "In Progress",
    board: "Service Desk",
    type: "Access",
    subtype: "Microsoft 365",
    item: "MFA",
    initialDescription: "User changed phone and cannot access Microsoft Authenticator.",
    internalNotes: ["User identity verified by callback."],
    attachments: [{ id: "ATT-1", fileName: "callback-approval.txt", size: "4 KB" }],
    activity: [{ id: "ACT-2", actor: "S. Patel", timestamp: "Today 10:04", message: "Confirmed user is locked out of MFA." }]
  },
  {
    id: "SR-104218",
    summary: "Shared mailbox access request",
    company: "Contoso Legal",
    contact: "Marco Silva",
    priority: "Low",
    status: "Waiting on Client",
    board: "Triage",
    type: "Request",
    subtype: "Exchange Online",
    item: "Mailbox Permissions",
    initialDescription: "Please give Marco access to billing@contoso.example.",
    internalNotes: ["Waiting for manager approval."],
    attachments: [],
    activity: [{ id: "ACT-3", actor: "System", timestamp: "Yesterday 16:42", message: "Requester added mailbox name." }]
  }
];

function includesAny(value, terms) {
  const normalized = value.toLowerCase();
  return terms.some(term => normalized.includes(term));
}

function analyzeTicket(ticket) {
  const context = [
    ticket.summary,
    ticket.initialDescription,
    ticket.company,
    ticket.type,
    ticket.subtype,
    ticket.item,
    ticket.priority
  ].join(" ");

  if (includesAny(context, ["license", "licence", "re-allocate", "reallocate"])) {
    return {
      category: "License Management",
      intent: "User license reallocation request",
      summary: "The requester wants a user license to be reallocated.",
      possibleSolution: "Review the current license assignment, identify the source and target users, remove the license from the old user, and assign it to the new user.",
      troubleshootingSteps: [
        "Confirm which user currently has the license.",
        "Confirm which user needs the license.",
        "Check if the license is available in Microsoft 365 admin center.",
        "Remove the license from the old user if approved.",
        "Assign the license to the new user.",
        "Validate the user can access the required service."
      ],
      questionsToAsk: [
        "Which user currently has the license?",
        "Which user should receive the license?",
        "Which specific license needs to be reallocated?",
        "Has manager approval been provided?"
      ],
      suggestedTicketNote: "Reviewed the request for license reallocation. Awaiting confirmation of source user, target user, and license type before proceeding.",
      escalationPath: "Escalate to Microsoft 365 administrator if license assignment fails or if there are insufficient available licenses.",
      confidence: 0.87
    };
  }

  if (includesAny(context, ["mfa", "authenticator", "challenge"])) {
    return {
      category: "Identity and MFA",
      intent: "MFA reset or sign-in recovery request",
      summary: "The user appears unable to complete an MFA challenge after changing authentication device.",
      possibleSolution: "Verify the user identity, reset the registered MFA methods, revoke active sessions, and ask the user to register a new method.",
      troubleshootingSteps: [
        "Confirm identity using the MSP-approved verification process.",
        "Check the user sign-in status in Microsoft Entra admin center.",
        "Review existing authentication methods.",
        "Reset MFA methods after approval.",
        "Revoke active sessions if the account may be exposed.",
        "Confirm the user can register a new method and sign in."
      ],
      questionsToAsk: [
        "Has the user's identity been verified?",
        "Did the user change phones or lose access to the old device?",
        "Is there any indication of suspicious sign-in activity?"
      ],
      suggestedTicketNote: "Verified MFA access issue. Next step is to confirm identity and reset authentication methods with approval.",
      escalationPath: "Escalate to identity administration or security if sign-in logs show suspicious activity.",
      confidence: 0.91
    };
  }

  return {
    category: "General Service Request",
    intent: "Support request requiring triage",
    summary: "The ticket needs more detail before a safe recommendation can be made.",
    possibleSolution: "Collect missing context, verify the requester, and classify the ticket before making changes.",
    troubleshootingSteps: [
      "Review the ticket summary and initial description.",
      "Identify the affected user, device, or service.",
      "Confirm business impact and urgency.",
      "Ask clarifying questions before taking action.",
      "Document findings in internal notes."
    ],
    questionsToAsk: ["Who is affected?", "What changed recently?", "What exact error or outcome is the user seeing?"],
    suggestedTicketNote: "Reviewed the ticket and need additional details before proceeding safely.",
    escalationPath: "Escalate to the relevant technical queue after confirming service area and impact.",
    confidence: 0.58
  };
}

function getTicketOr404(req, res) {
  const ticket = tickets.find(item => item.id === req.params.ticketId);
  if (!ticket) {
    res.status(404).json({ error: "Ticket not found" });
    return null;
  }
  return ticket;
}

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.get("/api/tickets", (_req, res) => {
  res.json(tickets);
});

app.get("/api/tickets/:ticketId", (req, res) => {
  const ticket = getTicketOr404(req, res);
  if (ticket) res.json(ticket);
});

app.post("/api/tickets", (req, res) => {
  const body = req.body;
  if (!body.summary || !body.company) {
    res.status(400).json({ error: "Summary and company are required" });
    return;
  }

  const id = `SR-${Math.floor(105000 + Math.random() * 9000)}`;
  const ticket = {
    id,
    summary: body.summary,
    company: body.company,
    contact: body.contact || "Unassigned contact",
    priority: body.priority || "Medium",
    status: "New",
    board: body.board || "Triage",
    type: body.type || "Request",
    subtype: body.subtype || "General",
    item: body.item || "General",
    initialDescription: body.initialDescription || body.summary,
    internalNotes: ["Ticket created manually from the service board."],
    attachments: [],
    activity: [{ id: `${id}-ACT-1`, actor: "Engineer", timestamp: "Just now", message: `Ticket created on ${body.board || "Triage"} board.` }]
  };

  tickets = [ticket, ...tickets];
  res.status(201).json(ticket);
});

app.post("/api/tickets/:ticketId/notes", (req, res) => {
  const ticket = getTicketOr404(req, res);
  if (!ticket) return;

  if (!req.body.note) {
    res.status(400).json({ error: "Note is required" });
    return;
  }

  ticket.internalNotes = [...ticket.internalNotes, req.body.note];
  ticket.activity = [
    ...ticket.activity,
    { id: `${ticket.id}-ACT-${ticket.activity.length + 1}`, actor: "AI Assistant", timestamp: "Just now", message: "Suggested note inserted." }
  ];
  res.json(ticket);
});

app.get("/api/companies/:companyName", (req, res) => {
  const company = companies[decodeURIComponent(req.params.companyName)];
  if (!company) {
    res.status(404).json({ error: "Company not found" });
    return;
  }
  res.json(company);
});

app.post("/api/analyze", async (req, res) => {
  const ticket = req.body.ticket;
  if (!ticket) {
    res.status(400).json({ error: "Ticket is required" });
    return;
  }

  await new Promise(resolve => setTimeout(resolve, 650));
  res.json(analyzeTicket(ticket));
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: "Unexpected server error" });
});

const server = app.listen(PORT, () => {
  console.log(`Automatey Manage API running at http://localhost:${PORT}`);
});

server.on("error", error => {
  if (error.code === "EADDRINUSE") {
    console.error(`API port ${PORT} is already in use.`);
    console.error("Stop the existing API process or run with another port:");
    console.error("  $env:API_PORT=4001; npm run dev:api");
    process.exit(1);
  }

  throw error;
});
