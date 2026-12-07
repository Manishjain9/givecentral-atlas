/* Supplementary copy for atlas-feature.html — pull-quote, quick facts, overview,
   tour chapters, and per-step screenshot captions. Layered over atlas-feature-data.js.
   shotcaps[] align 1:1 with each module's steps[] in atlas-feature-data.js. */
window.ATLAS_FEATURE_COPY = {

dashboard:{
 pull:"The first screen your team sees should already know what the day needs. The Dashboard does.",
 facts:[["Who it's for","Every role — officer to bishop"],["Best for","Starting the day without five tabs open"],["Replaces","Scattered task lists & manual totals"]],
 overview:"The Dashboard is role-aware: it assembles each person's tasks, pledges, live totals and Guru AI insights into one home screen. Nothing to configure and nothing to hunt for — the work that needs them is already on top the moment they sign in.",
 tour:["The daily priorities band","Live KPI cards & drill-down","Today's tasks & pledges","The Guru AI insight panel"],
 shotcaps:["The greeting band summarizing today's tasks, pledges and week-to-date total","The live KPI cards — gifts today, pledges due, active donors, pipeline value","The Tasks-due and Pledges-due worklists for today","The Guru AI panel with lapsing-donor and next-ask suggestions"]},

donors:{
 pull:"Open one record and know the whole relationship — the household, the history, the next move.",
 facts:[["Who it's for","Gift officers & development staff"],["Best for","Walking into any conversation prepared"],["Replaces","Siloed giving, pledge & contact sheets"]],
 overview:"Every constituent lives on one 360° record — giving, pledges, households, relationships, parish history, tags and notes — updated in real time as gifts sync. It's the single source of truth every other module draws from.",
 tour:["Search & open a record","The 360° overview header","Gifts, Pledges & Relationships tabs","Logging a gift, task or note"],
 shotcaps:["The donor header with search, name and key flags","The summary cards — lifetime giving, YTD, open pledges, last gift","The record tabs: gifts ledger, pledges, relationships and notes","The spouse and contact panel with inline actions"]},

gifts:{
 pull:"Record it once, correctly — and let receipts, pledges and reconciliation take care of themselves.",
 facts:[["Who it's for","Finance & development operations"],["Best for","High-volume gift & pledge entry"],["Replaces","Manual receipting & hand-matched pledges"]],
 overview:"Gifts & Pledges captures every gift type and multi-year pledge, speeds the heavy days with smart batches and Batch AI, and keeps receipts and designations clean enough to hand straight to finance.",
 tour:["Recording a single gift","Building a multi-year pledge","Smart batches with Batch AI","Receipting & reconciliation"],
 shotcaps:["The gift-entry form with type, fund, appeal and campaign","The pledge schedule with installments and balance tracking","The smart-batch grid with AI-suggested matches","The receipting and reconciliation view"]},

"gift-correction":{
 pull:"Fix the mistake, keep the proof. Every change leaves an immutable trail.",
 facts:[["Who it's for","Finance, DBAs & operations"],["Best for","Corrections that survive an audit"],["Replaces","Silent edits that break the ledger"]],
 overview:"Corrections, reversals and write-offs run through a guided, approval-gated flow that never erases the original and always writes an exportable audit entry — so the ledger stays reconciled and the auditors stay satisfied.",
 tour:["The correction worklist","Choosing the correction type","Routing for DBA approval","The immutable audit entry"],
 shotcaps:["The worklist of gifts flagged for correction or review","The correction panel with reason and change type","The approval step awaiting DBA or finance sign-off","The permanent audit entry — who, what, when and why"]},

campaigns:{
 pull:"Know you're behind on week three, not at month-end — while you can still do something about it.",
 facts:[["Who it's for","Directors & campaign managers"],["Best for","Running the Annual Appeal live"],["Replaces","Month-end spreadsheet roll-ups"]],
 overview:"Campaigns & Appeals tracks every push — annual, capital, parish — with live goal pacing and parish-by-parish, fund-by-fund breakdowns, and outreach tied to the campaign so results attribute themselves.",
 tour:["The campaign dashboard","Pacing against goal","Breakdown by parish & fund","Launching tied outreach"],
 shotcaps:["The campaign header — raised, goal, pace and donor count","The pacing visuals: ahead or behind for this point in time","The per-parish and per-fund breakdown","Segmented outreach launched from the campaign"]},

funds:{
 pull:"A restricted gift is a promise. Funds keeps it provable, to the penny.",
 facts:[["Who it's for","Finance & controllers"],["Best for","Keeping restricted money reconciled"],["Replaces","Rebuilding fund balances by hand"]],
 overview:"Funds tracks restricted and unrestricted balances live, maps cleanly to your general ledger, and keeps designations right at the point of entry — so month-end is a reconciliation, not a reconstruction.",
 tour:["The funds list & balances","Inside a single fund","Confirming designations","Reporting & GL reconciliation"],
 shotcaps:["The funds list with type and live balance for each","A single fund's balance, GL mapping and gift detail","Designation review — gifts landing in the right fund","Fund-level reporting ready for reconciliation"]},

appeals:{
 pull:"If you can't attribute the gift, you can't improve the ask. Appeals attributes every one.",
 facts:[["Who it's for","Annual giving & operations"],["Best for","Measuring which ask actually works"],["Replaces","Unattributed, unmeasured mailings"]],
 overview:"Appeals gives every ask a code, attributes gifts back automatically, and reports response rate, revenue and ROI by channel and parish — so next year's plan runs on evidence, not instinct.",
 tour:["Creating an appeal & code","Automatic gift attribution","Response & ROI","Comparing asks"],
 shotcaps:["The appeal setup with code, channel and target segment","Gifts attributing back to the appeal automatically","The response-rate, revenue and ROI view","Appeals lined up by channel and parish to compare"]},

reports:{
 pull:"From “how'd we do?” to board-ready in minutes — no data request, no IT ticket.",
 facts:[["Who it's for","Everyone, staff to leadership"],["Best for","Answering a question without waiting"],["Replaces","Exported spreadsheets & manual formatting"]],
 overview:"Reports pairs pre-built reports with a drag-and-drop builder, saved and scheduled views, in-report donor search, and chart output — so anyone on staff can get a board-ready answer in a few clicks.",
 tour:["Pre-built & saved reports","The drag-and-drop builder","In-report donor search","Save, schedule & export"],
 shotcaps:["The reports home — pre-built reports and your saved views","The builder with fields, filters and live preview","In-report donor search with drill-down to the record","Save, schedule and export to CSV or PDF"]},

pipeline:{
 pull:"Major gifts are lost to silence, not to “no.” The pipeline makes sure no prospect goes quiet.",
 facts:[["Who it's for","Major-gift officers & directors"],["Best for","Moves management & forecasting"],["Replaces","A spreadsheet and a few memories"]],
 overview:"The Prospect Pipeline makes major-gift work visible — stages, ask amounts, probability, officer portfolios and next-step tasks — with a weighted forecast leadership can actually plan around.",
 tour:["The whole pipeline by stage","Inside a prospect","Advancing the stage","Setting the next step"],
 shotcaps:["The pipeline header — total ask, weighted value, active prospects","A prospect card with ask, stage, owner and capacity","Moving a prospect to the next stage","Adding the next-step note or task"]},

tasks:{
 pull:"The thank-you that never happened costs the next gift. Tasks makes sure it happens.",
 facts:[["Who it's for","Gift officers & development staff"],["Best for","Never missing a follow-up"],["Replaces","Sticky notes & inbox reminders"]],
 overview:"Tasks & Reminders keeps every call, letter and follow-up in one queue — many created automatically from gifts, pledges and pipeline moves — with reminders, snooze and reassignment so nothing slips.",
 tour:["Your task queue","Working a task in context","Snooze & reassign","Auto-created tasks"],
 shotcaps:["Your queue, sorted by due date with overdue flagged","A task linked to its donor, gift or pledge","Snoozing or reassigning a task with context intact","Follow-up tasks generated automatically from activity"]},

communications:{
 pull:"Scattered outreach looks like no outreach. Communications makes it one coordinated voice.",
 facts:[["Who it's for","Annual giving & communications"],["Best for","Stewarding donors at scale"],["Replaces","Emails from personal inboxes"]],
 overview:"Communications centralizes segmented email, appeals, receipts and statements, with every touch logged to the donor timeline — so the whole team sees one coordinated relationship, not scattered messages.",
 tour:["Choosing a segment","Composing from a template","Scheduling the send","Tracking & logging"],
 shotcaps:["Segment selection by giving, tag, parish or appeal","The template composer with personalization and preview","Scheduling the send or automating receipts","Engagement tracking, logged to the donor timeline"]},

events:{
 pull:"The gala guest who's a prospect should land on their record — not stay stuck in a ticketing tool.",
 facts:[["Who it's for","Event & development staff"],["Best for","Galas & parish events tied to donors"],["Replaces","A separate, disconnected ticketing tool"]],
 overview:"Events runs registration, sponsors, revenue and check-in, and connects every attendee and dollar back to the donor record — so an event becomes part of the relationship, not an island.",
 tour:["Setting up the event","Registration & sponsors","Day-of check-in","Measuring & following up"],
 shotcaps:["Event setup with ticket tiers, sponsorship levels and capacity","Registration and sponsor revenue climbing toward goal","Day-of check-in updating attendance live","Net revenue and attendance, with guests routed to the pipeline"]},

volunteers:{
 pull:"Volunteers are donors of time — and often of money. Steward both from one record.",
 facts:[["Who it's for","Volunteer & event coordinators"],["Best for","Rosters, roles & scheduling"],["Replaces","The sign-up spreadsheet"]],
 overview:"Volunteers manages sign-ups, roles, schedules and hours, with reminders that cut no-shows and activity linked to the constituent record — so the people who give time are stewarded like the people who give money.",
 tour:["Opening a sign-up","Assigning roles & schedule","Sending reminders","Tracking hours & recognition"],
 shotcaps:["A sign-up with the roles and slots to fill","Volunteers placed into roles and time slots","Automatic reminders going out to volunteers","Hours logged and reflected on each constituent record"]},

guru:{
 pull:"Your database already knows who's slipping. Guru is the one finally watching for it.",
 facts:[["Who it's for","Officers, directors, every user"],["Best for","Catching signals you've no time to find"],["Replaces","Hoping someone notices in time"]],
 overview:"Guru AI predicts lapsing donors, drafts stewardship, generates meeting briefs and surfaces the next best action — working only on your data, suggesting rather than sending, with a human always in the loop.",
 tour:["Reading the insights","Asking about your data","Generating a brief or draft","Approving the action"],
 shotcaps:["The insight panel — lapsing donors and upgrade candidates, with reasons","Asking Guru a question in plain language","A generated meeting brief or drafted thank-you","You approving, editing or dismissing — nothing auto-sends"]},

analytics:{
 pull:"The forest for leadership, with the trees one click away.",
 facts:[["Who it's for","Bishops, directors & boards"],["Best for","Diocese-wide trends & comparisons"],["Replaces","A chart you can't look behind"]],
 overview:"Analytics rolls up giving trends, retention and parish performance into executive dashboards that drill straight down to the records behind any number — always built on live data.",
 tour:["The leadership dashboard","Giving & retention trends","Comparing parishes","Drilling into the detail"],
 shotcaps:["The executive view — diocese-wide totals and trends","Giving and retention direction over time","Parish and fund rollups ranked by performance","Drilling from a chart down to the donors behind it"]},

users:{
 pull:"One diocese, many parishes — give everyone exactly the access they need, and nothing they shouldn't.",
 facts:[["Who it's for","Administrators & diocesan IT"],["Best for","Precise, scoped access control"],["Replaces","All-or-nothing permissions"]],
 overview:"Users & Roles grants granular, module-level permissions with a clear authority model, scopes parish users to their own data, and logs every change — with suspicious-login monitoring built in.",
 tour:["Reviewing roles","Setting module authority","Scoping & assigning users","Monitoring access"],
 shotcaps:["The roles view — each role, its users and what it can do","Module-level view, edit, approve and admin rights","Assigning users and scoping parish access","The change audit and suspicious-login surface"]},

tags:{
 pull:"Define “lapsed major donors” once. Use the exact same group everywhere.",
 facts:[["Who it's for","Development & communications"],["Best for","Consistent, reusable targeting"],["Replaces","A fresh list pull for every mailing"]],
 overview:"Tags & Segments builds smart, rule-based segments and manual tags that stay current and flow into reports, communications and appeals — so targeting is consistent and never rebuilt from scratch.",
 tour:["The tag & segment library","Building a smart segment","Manual tagging","Using it everywhere"],
 shotcaps:["The shared library of tags and segments, with counts","Building a segment from giving, recency and parish rules","Applying manual tags for board members and VIPs","Dropping a segment into a report, email or appeal"]},

integrations:{
 pull:"A platform that doesn't connect is just another silo. Atlas is built to connect.",
 facts:[["Who it's for","Administrators, IT & operations"],["Best for","Keeping your whole stack in sync"],["Replaces","Re-keying between disconnected tools"]],
 overview:"Integrations connects GiveCentral natively plus email, wealth-screening and accounting, with webhooks and an API for everything else — so your stack works as one system, not a pile of silos.",
 tour:["Your connections","Connecting a tool","Webhooks & API","Monitoring the flow"],
 shotcaps:["The integrations view — connected tools and their health","Adding a connection and mapping its data","Webhooks and the API for custom flows","Sync status, catching issues before data drops"]},

triggers:{
 pull:"When this happens, do that — reliably, every time, so the routine never depends on memory.",
 facts:[["Who it's for","Administrators & operations"],["Best for","Automating stewardship & alerts"],["Replaces","Hoping someone remembers to follow up"]],
 overview:"Smart Triggers automate the predictable work — welcomes, reminders, alerts, tasks — with multi-step rules that fire reliably and log every action, so the routine runs itself and stays accountable.",
 tour:["Your triggers","Defining a rule","Chaining steps","Enabling & monitoring"],
 shotcaps:["The list of automation rules and whether each is active","Defining the event, conditions and action","Chaining conditions and actions for multi-step flows","A trigger enabled, with its logged activity"]},

sync:{
 pull:"A sync you can't see is a sync you can't trust. This one shows its work.",
 facts:[["Who it's for","Administrators & data managers"],["Best for","Real-time, clean GiveCentral data"],["Replaces","Invisible, break-prone imports"]],
 overview:"Sync keeps Atlas and GiveCentral in lockstep — real-time gifts, form and fund mapping, error retry, duplicate management and a health dashboard — so your data is always current and always clean.",
 tour:["The health dashboard","Form & fund mappings","Resolving flagged issues","Trusting the flow"],
 shotcaps:["The sync hub — pipeline status, activity and issues","How GiveCentral forms and funds map into Atlas","The error and duplicate queues to work","A healthy pipeline syncing gifts in real time"]},

location:{
 pull:"Parish autonomy and diocesan oversight — Atlas gives you both, with no trade-off.",
 facts:[["Who it's for","Diocesan admins & parish staff"],["Best for","One platform across many parishes"],["Replaces","Scattered tools or a central bottleneck"]],
 overview:"The Parish Portal gives every parish its own secure, scoped view — simple enough for non-technical staff — while the diocese keeps oversight, approves submissions, and rolls every parish into one picture.",
 tour:["Every location at a glance","A parish's scoped view","Reviewing submissions","Diocese-wide rollups"],
 shotcaps:["The portal listing every parish with activity and status","A parish working in its own scoped, secure view","Parish submissions coming to the diocese for approval","Every parish's giving rolling up to the diocese"]}

};
