/* Boards for the software that follows Books (Karthik, 1 Jan 2027): "Implement something similar for other modules too". books.js draws them in the
   dialog on the Products page and on each page. Each area is [id, tone, title, line, functions, width, height, picture]. All six are in development.
   Sources: product-data.js and Scutoid's Works modules page. Areas are listed column by column, two to a column. */
const BOARDS = (() => {
  const r = (a, b) => `<p class="bk-r"><span>${a}</span><b>${b}</b></p>`, chip = (t, c) => `<em class="bk-chip ${c}">${t}</em>`, chips = a => `<div class="bk-chips">${a.map(([t, c]) => chip(t, c)).join('')}</div>`;
  const bars = (a, low) => `<div class="bk-bars">${a.map((h, i) => `<i style="--h:${h}%;--i:${i}"${i === low ? ' class="low"' : ''}></i>`).join('')}</div>`;
  const big = (n, t, a, b = '') => `<b class="bk-big">${b}<span data-n="${n}">${t}</span></b><small>${a}</small>`, steps = a => `<div class="bk-steps3">${a.map(x => `<i>${x}</i>`).join('')}</div>`;
  const ticks = (a, no) => `<ul class="bk-tk">${a.map((x, i) => `<li${i === no ? ' class="no"' : ''}>${x}</li>`).join('')}</ul>`, men = (a, on) => `<ul class="bk-men">${a.map((x, i) => `<li${i === on ? ' class="on"' : ''}>${x}</li>`).join('')}</ul>`;
  const move = (a, b) => `<div class="bk-mv"><span>${a}</span><i></i><span>${b}</span></div>`, line = d => `<svg class="bk-curve" viewBox="0 0 260 70" preserveAspectRatio="none"><path pathLength="1" d="${d}"/></svg>`;
  return {
    inv: [
      ['stock', 'teal', 'Stock on hand', 'What you have, and where it is.', ['Several locations, each with its bins', 'Lots, batches and serial numbers', 'Barcode scanning', 'Stock held for a customer or with a job worker'], 300, 270, bars([80, 55, 90, 70, 35, 16, 85, 60], 5) + r('Connector J7, bin B2', '12 left')],
      ['reels', 'orange', 'Reels and sensitive parts', 'Electronics stock, tracked the way it is handled.', ['Reels and cut tape', 'Moisture-sensitive parts'], 300, 180, r('Reel R-88', chip('Sealed', 'g')) + r('Reel R-91', chip('Opened', 'o'))],
      ['plan', 'purple', 'Material planning', 'Shortages found before they stop a build.', ['Planned on live stock and open supply', 'Shortages with the reason for each', 'What is clear to build'], 260, 220, big(3, '3', 'parts short for next week') + r('Clear to build', '8 of 11'), 1],
      ['agent', 'navy', 'Planning Agent', 'Planned. It drafts and a planner approves.', ['Groups planning exceptions and explains them', 'Drafts a plan, with a reason and source for each action', 'Leaves the planner to approve, edit or reject each line'], 260, 230, men(['Shortage found', 'Plan drafted', 'Approved by Asha'], 2)],
      ['job', 'pink', 'Job work', 'Goods out and back, against a challan.', ['Material sent to job workers and received back', 'Returns reconciled with the challan', 'Customer-owned stock kept apart', 'The GST job-work return, made from the record'], 300, 220, move('Stores', 'Delta Machining') + r('Sent on challan', '240') + r('Due back', '13 Nov'), 1],
      ['value', 'blue', 'Valuation', 'What the stock is worth.', ['First-in-first-out or weighted average', 'Landed cost added to each item'], 300, 230, line('M4 60C60 54 90 30 140 34S220 12 256 8') + r('Stock value', '₹38,20,000')],
      ['build', 'green', 'Kits and build orders', 'Everything a build needs, picked together.', ['Kits picked for a build', 'Build orders from start to finish'], 260, 230, ticks(['Boards', 'Connectors', 'Fasteners', 'Labels'], 3)],
      ['send', 'orange', 'Despatch', 'Papers raised from the same record.', ['Despatch documents', 'E-way bills in India', 'Transfer invoices between your locations'], 260, 220, steps(['Pick', 'Pack', 'Send']) + r('DN-1190', chip('E-way bill', 'b')), 1]
    ],
    pro: [
      ['quotes', 'purple', 'Supplier quotes', 'Compared on one basis before you order.', ['Quote requests sent to several suppliers', 'Units and currency brought to one basis', 'Tooling, duty and freight counted in'], 300, 250, r('Supplier A', '₹98,400') + `<p class="bk-r bk-tot"><span>Supplier B</span><b>₹92,300</b></p>` + r('Supplier C', '₹95,100')],
      ['import', 'blue', 'Imports', 'The full cost of buying abroad.', ['Import papers kept with the order', 'Duty held in landed cost'], 300, 200, r('Goods', '₹3,60,000') + r('Duty and freight', '₹54,000'), 1],
      ['ask', 'teal', 'Purchase requests', 'Anyone who needs a part can ask for it.', ['Requests turned into quote requests or orders', 'Orders raised from the parts list and the plan'], 260, 200, steps(['Request', 'Quote', 'Order'])],
      ['agent', 'navy', 'Purchase Agent', 'Planned. A person approves every order.', ['Finds shortages', 'Gets prices where none are valid', 'Compares quotes', 'Drafts purchase orders and follow-ups', 'Never approves, sends, pays, creates a supplier or touches bank details'], 260, 250, men(['Quotes compared', 'PO-7710 drafted', 'Approved by Ravi'], 2)],
      ['orders', 'orange', 'Purchase orders', 'What you ordered, and when it lands.', ['Orders with approval before they go out', 'Acknowledgements from suppliers', 'Delivery dates against the build that needs them'], 300, 220, big(481440, '4,81,440', 'PO-7710 · Mehta Castings', '₹') + r('Delivery', '24 Nov'), 1],
      ['match', 'green', 'Bill matching', 'Differences caught before you pay.', ['Order, receipt and bill matched three ways', 'Goods receipts against the order', 'Approved bills designed to post to Scutoid Books'], 300, 230, ticks(['Order PO-7710', 'Receipt GRN-2291', 'Bill checked'])],
      ['who', 'pink', 'Suppliers', 'Checked once, then ready to use.', ['Onboarding with GSTIN, PAN and Udyam', 'Bank details on the supplier record'], 260, 230, chips([['GSTIN', 'p'], ['PAN', 'u'], ['Udyam', 'o'], ['Bank', 'b']]) + r('Sai Fasteners', chip('Verified', 'g'))],
      ['small', 'orange', 'Paying small suppliers', 'The legal limit, counted for you.', ['A clock on each bill from a small supplier in India'], 260, 220, big(9, '9', 'days left to pay') + r('Limit', '45 days'), 1]
    ],
    plm: [
      ['parts', 'purple', 'Items and parts lists', 'The product, down to its last part.', ['Controlled items', 'Parts lists with many levels', 'Where each part is used'], 300, 250, r('Controller board', chip('Rev C', 'u')) + r('Connector J7', chip('Changed', 'o')) + r('Regulator', chip('Rev A', 'b'))],
      ['files', 'blue', 'Design files', 'Drawings brought in from your CAD tools.', ['A vault for design files', 'CAD connectors', 'Parts lists imported from CAD, with no retyping'], 300, 200, move('CAD', 'Vault') + r('Housing drawing', chip('Rev C', 'b')), 1],
      ['rev', 'green', 'Revisions', 'One released revision for everyone.', ['The same current revision for purchasing, stores and the shop floor'], 260, 220, steps(['Rev A', 'Rev B', 'Rev C']) + r('Released', 'Rev C'), 1],
      ['ai', 'navy', 'AI in PLM', 'It drafts. People release.', ['Assisted and Delegated AI actions of its own', 'The same records shared with the other Scutoid Agents'], 260, 230, men(['Change drafted', 'Effect checked', 'Released by Asha'], 2)],
      ['change', 'orange', 'Engineering change', 'See what a change touches first.', ['Change requests and change orders', 'The effect on stock, open orders and work in progress', 'Approval after the effect is shown'], 300, 230, r('Stock on Rev B', '46') + r('Open orders', '2') + r('Work in progress', '1')],
      ['start', 'teal', 'When a change starts', 'No mixing of old and new.', ['From an agreed date', 'From a serial number'], 300, 220, move('Rev B', 'Rev C') + r('From board', '0101')],
      ['source', 'pink', 'Approved sources', 'Who may make it, and who may sell it.', ['Approved manufacturer lists', 'Approved source lists', 'Compliance records'], 260, 220, ticks(['Mehta Castings', 'Orion Tooling', 'New source'], 2), 1],
      ['first', 'orange', 'First article and launch', 'The records a customer expects.', ['First-article packs', 'Checklists for new product introduction'], 260, 230, big(14, '14', 'of 16 records ready') + steps(['Pilot', 'Check', 'Launch'])]
    ],
    mes: [
      ['orders', 'orange', 'Work orders', 'From release to the last unit.', ['Orders on routings, released with their material', 'What is released, in progress, on hold and due'], 300, 230, big(168, '168', 'of 240 boards on WO-2231, Line 2') + steps(['Load', 'Solder', 'Test', 'Pack']), 1],
      ['trace', 'pink', 'Traceability', 'From a finished board to the reel it used.', ['Who built it, on which line, from which batches', 'Back to the lot, reel, operation and operator', 'Forward to who received it', 'Panel serial numbers and the repair loop'], 300, 230, r('Board', '168') + r('Reel', 'R-88') + r('Operator', 'S. Nair')],
      ['plan', 'blue', 'Scheduling', 'Planned against the capacity you have.', ['Finite scheduling', 'Dispatch lists'], 260, 210, bars([60, 85, 72, 96, 40], 3) + r('Line 2', 'Full Thursday')],
      ['agent', 'navy', 'Shop-floor Voice Assistant', 'Planned. English only at launch.', ['Reads each step aloud, safety first', 'Turns a spoken report into one transaction', 'Shows what it understood before acting', 'Waits for the operator to confirm', 'Never skips a required check'], 260, 250, men(['“Step 3 done”', 'Heard: step 3', 'Confirmed by operator'], 2)],
      ['steps', 'teal', 'Work instructions', 'The latest step, at the station.', ['Step-by-step screens on shared devices', 'Only the current instruction shown', 'Readings checked against limits'], 300, 230, ticks(['Fit the housing', 'Torque to 4 Nm', 'Scan the label'], 2)],
      ['kit', 'green', 'Material and kitting', 'The right reel in the right feeder.', ['Material issue and backflush', 'Kitting by reel', 'Feeder verification'], 300, 230, r('Feeder 12', chip('Matches', 'g')) + r('Feeder 13', chip('Wrong reel', 'p')), 1],
      ['cost', 'purple', 'Production cost', 'What each order really cost.', ['Value of work in progress', 'Actual cost for each work order'], 260, 230, line('M4 58C60 50 120 44 160 30S230 16 256 10') + r('In progress', '₹6,40,000'), 1],
      ['machine', 'blue', 'Machines', 'Read, never controlled.', ['Counts, states and faults read from connected machines'], 260, 230, r('Printer', chip('Running', 'g')) + r('Oven', chip('Fault', 'o'))]
    ],
    qua: [
      ['fix', 'orange', 'Corrective actions', 'Closed only when the fix holds.', ['Corrective and preventive action', '8D reports', 'Checks that the fix worked'], 300, 230, `<b>CA-0214 · Solder bridging</b>` + steps(['Contain', 'Cause', 'Fix', 'Check'])],
      ['audit', 'blue', 'Audits', 'Ready before the auditor is.', ['Audit programmes and checklists', 'Findings, evidence and reports'], 300, 230, ticks(['Checklist done', 'Evidence attached', 'Finding to close'], 2), 1],
      ['trace', 'pink', 'Trace a complaint', 'Back to the cause, forward to who is affected.', ['Back to the batch, supplier, line and shift', 'Forward from the same lot'], 260, 230, r('Batch', 'B-0192') + r('Line', 'Line 2') + r('Shift', 'Night')],
      ['agent', 'navy', 'Quality Agent', 'Planned. Two people sign the 8D.', ['Reads certificates, complaints and traces', 'Drafts non-conformances and 8D reports', 'A person completes the report, and a second approves it'], 260, 230, men(['8D drafted', 'Completed by S. Nair', 'Approved by Asha'], 2)],
      ['chart', 'purple', 'Process control', 'Drift seen while there is time to act.', ['Control charts and rules', 'Reaction plans when a limit is crossed'], 300, 230, line('M4 44L34 34L64 46L94 28L124 40L154 24L184 6L214 36L256 38') + r('Above the limit', chip('Lot held', 'p'))],
      ['supply', 'green', 'Supplier quality', 'A score behind every supplier.', ['Corrective action requests, with replies tracked', 'Supplier scorecards', 'Certificates', 'Suspect counterfeit parts handled apart'], 300, 230, big(92, '92', 'quality score, Sai Fasteners') + r('Requests open', '4')],
      ['inspect', 'teal', 'Inspections and defects', 'Included for every customer.', ['Inspections and non-conformances', 'Each linked to its lot, process and supplier'], 260, 230, r('Inspected', '80') + r('Set aside', '3') + r('Lot', chip('On hold', 'o')), 1],
      ['docs', 'orange', 'Controlled documents', 'In the shared foundation too.', ['The current version of each document, under control'], 260, 230, r('Solder procedure', chip('Current', 'g')) + r('Label check', chip('In review', 'o'))]
    ],
    pm: [
      ['tasks', 'blue', 'Tasks and milestones', 'What comes next, and what waits on it.', ['Tasks and dependencies', 'Milestones', 'People and materials tied to real orders'], 300, 230, ticks(['Design frozen', 'Tooling ordered', 'Pilot build'], 2)],
      ['pilot', 'teal', 'Pilot to release', 'What the pilot teaches goes back into the design.', ['New products from pilot build to release', 'Findings fed back to the parts list'], 300, 230, move('Pilot build', 'Parts list') + r('Findings', '6'), 1],
      ['gates', 'purple', 'Stage gates', 'A decision before the next stage.', ['Gates between stages, with a person deciding'], 260, 220, steps(['Gate 1', 'Gate 2', 'Gate 3']) + r('PRJ-031', chip('At gate 3', 'o')), 1],
      ['time', 'orange', 'Timesheets', 'Hours that reach the project cost.', ['Weekly timesheets', 'Approved time counted against the budget'], 260, 240, bars([70, 82, 64, 90, 48]) + r('This week', '36 hours')],
      ['cost', 'pink', 'Budget and cost', 'Seen as it is committed.', ['Budget against commitments and actual cost', 'Cost from purchase orders, receipts, time and work orders'], 300, 250, big(3870000, '38,70,000', 'actual and committed, PRJ-031', '₹') + r('Budget', '₹42,00,000')],
      ['bill', 'green', 'Milestone billing', 'Reach it, then invoice it.', ['Invoices raised when a milestone is reached', 'Designed to post to Scutoid Books'], 300, 210, r('On delivery', '50%') + r('Invoice', chip('Draft Ready', 'g')), 1],
      ['template', 'orange', 'Templates', 'A head start for work you repeat.', ['New product introduction', 'Plant set-up', 'Engineer-to-order work'], 260, 230, chips([['New product', 'o'], ['Plant set-up', 'b'], ['Engineer to order', 'u']])],
      ['list', 'navy', 'All projects', 'One simple list.', ['Every project with its stage and due date'], 260, 230, men(['Controller board', 'Test fixture', 'Second line'], 0)]
    ]
  };
})();
