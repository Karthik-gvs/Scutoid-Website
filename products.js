/* Products page: application demo + product cards and details + secondary navigation */
const $ = id => document.getElementById(id);
const root = document.documentElement;
/* ---------- Application glimpse (illustrative data) ---------- */
// Accents follow the design system: operations = teal, Books = pink (color-tokens.md, App accent tokens)
const TEAL = { brand: '#2DA2B5', dark: '#24818F', light: '#81C7D3', fg: '#0C0C0C' };
const PINK = { brand: '#E84271', dark: '#C73660', light: '#F18EAA', fg: '#FFFFFF' };

const APPS = {
  plm: {
    label: 'PLM', logo: 'assets/1.PLM.png', accent: TEAL, crumb: 'Design', title: 'Parts', view: 'All Parts', newLabel: 'New Part',
    kpis: [['Active parts', '1,248', 'purple', null, '+4.2%', 'up', 'across 18 assemblies'], ['Open changes', '14', 'blue', null, '−2', 'down', '3 awaiting approval'], ['AI flags', '3', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Part', 'Name', 'Phase', 'Revision', 'Owner'],
    rows: [
      { c: ['PRT-1042', 'Gear housing', ['Design', 'teal'], ['Rev C', 'outline'], 'A. Rao'], facts: [['Material', 'EN-GJL-250'], ['Used in', '3 assemblies']],
        find: [['warn', 'Rev C changes the material grade. 2 open work orders still use Rev B.'], ['warn', 'Customer certificate is missing for this revision.'], ['ok', 'Drawing and specification are attached.']],
        next: 'Notify the owners of the 2 work orders and request the certificate before release.' },
      { c: ['PRT-1043', 'Shaft coupling', ['Production', 'yellow'], ['Rev B', 'outline'], 'S. Nair'], facts: [['Material', 'C45 steel'], ['Used in', '5 assemblies']],
        find: [['ok', 'All approvals are complete.'], ['ok', 'No open changes.']], next: 'No action needed.' },
      { c: ['PRT-1051', 'Sensor bracket', ['Prototype', 'pink'], ['Rev A', 'outline'], 'M. Iyer'], facts: [['Material', 'Aluminium 6061'], ['Used in', '1 assembly']],
        find: [['warn', 'Supplier specification is not linked to this part.'], ['ok', 'Drawing is attached.']], next: 'Link the supplier specification, then submit for review.' },
      { c: ['PRT-1060', 'Cover plate', ['Pre-Production', 'orange'], ['Rev A', 'outline'], 'A. Rao'], facts: [['Material', 'Mild steel'], ['Used in', '2 assemblies']],
        find: [['ok', 'Inspection plan is attached.'], ['ok', 'Cost roll-up is current.']], next: 'No action needed.' }
    ]
  },
  mes: {
    label: 'MES', logo: 'assets/1.MES_Manufactoring.png', accent: TEAL, crumb: 'Manufacturing', title: 'Work Orders', view: 'All Work Orders', newLabel: 'New Work Order',
    kpis: [['In progress', '23', 'blue', null, '+3', 'up', 'on 4 lines'], ['On hold', '2', 'orange', null, '+1', 'down', 'quality hold'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Work order', 'Item', 'Quantity', 'Status', 'Due'],
    rows: [
      { c: ['WO-2231', 'Gear housing', '120', ['In Progress', 'orange'], '14/11/2026'], facts: [['Line', 'Line 2'], ['Batch', 'B-0192']],
        find: [['warn', 'Inspection step 4 has no reading recorded. A quality hold is suggested.'], ['ok', 'Material batch is traced.']],
        next: 'Place a quality hold on WO-2231 and ask the inspector to record step 4.' },
      { c: ['WO-2232', 'Shaft coupling', '300', ['Released', 'blue'], '18/11/2026'], facts: [['Line', 'Line 1'], ['Batch', 'B-0185']],
        find: [['ok', 'Routing and tooling are ready.'], ['ok', 'Operators are certified.']], next: 'No action needed.' },
      { c: ['WO-2229', 'Cover plate', '80', ['On Hold', 'neutral'], '12/11/2026'], facts: [['Line', 'Line 3'], ['Batch', 'B-0179']],
        find: [['warn', 'Hold has lasted 5 days. Due date is at risk.'], ['ok', 'Root cause is recorded.']], next: 'Review the hold with the quality lead and set a release date.' },
      { c: ['WO-2227', 'Sensor bracket', '50', ['Complete', 'green'], '09/11/2026'], facts: [['Line', 'Line 2'], ['Batch', 'B-0176']],
        find: [['ok', 'All inspections passed.'], ['ok', 'Batch history is complete.']], next: 'No action needed.' }
    ]
  },
  pro: {
    label: 'Procurement', logo: 'assets/1.Procurement.png', accent: TEAL, crumb: 'Buy', title: 'Purchase Orders', view: 'All Orders', newLabel: 'New Order',
    kpis: [['Open orders', '38', 'blue', null, '+5', 'up', '₹62,40,000.00 committed'], ['Awaiting approval', '6', 'orange', null, '+2', 'down', 'oldest 3 days'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Order', 'Supplier', 'Amount', 'Status', 'Delivery'],
    rows: [
      { c: ['PO-7710', 'Mehta Castings', '₹4,81,440.00', ['Pending Approval', 'orange'], '24/11/2026'], facts: [['Item', 'Gear housing blank'], ['Terms', '30 days']],
        find: [['warn', 'Supplier tax registration is not verified yet.'], ['warn', 'Tax rate differs from the item master.'], ['ok', 'Price is within 3% of the last order.']],
        next: 'Verify the supplier registration and confirm the tax rate before approving.' },
      { c: ['PO-7708', 'Sai Fasteners', '₹92,300.00', ['Approved', 'teal'], '20/11/2026'], facts: [['Item', 'Fasteners M8'], ['Terms', '45 days']],
        find: [['ok', 'Supplier verified.'], ['ok', 'Matches the approved quote.']], next: 'No action needed.' },
      { c: ['PO-7705', 'Kaveri Steels', '₹12,40,000.00', ['Sent', 'blue'], '28/11/2026'], facts: [['Item', 'C45 steel bar'], ['Terms', '30 days']],
        find: [['ok', 'Supplier verified.'], ['warn', 'Delivery date is later than the production plan needs.']], next: 'Ask the supplier to bring the delivery forward.' },
      { c: ['PO-7701', 'Orion Tooling', '₹58,750.00', ['Received', 'green'], '08/11/2026'], facts: [['Item', 'Inserts'], ['Terms', '30 days']],
        find: [['ok', 'Order, receipt and invoice match.']], next: 'No action needed.' }
    ]
  },
  inv: {
    label: 'Inventory', logo: 'assets/1.Inventory.png', accent: TEAL, crumb: 'Stock', title: 'Batches', view: 'All Batches', newLabel: 'New Batch',
    kpis: [['Items in stock', '3,420', 'blue', null, '+1.8%', 'up', 'across 4 locations'], ['With job workers', '5', 'orange', null, '+1', 'down', 'goods out'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Batch', 'Item', 'Quantity', 'Location', 'Status'],
    rows: [
      { c: ['B-0192', 'Rubber seal 40 mm', '1,200', 'Stores A', ['Active', 'green']], facts: [['Received', '02/10/2026'], ['Shelf life ends', '22/11/2026']],
        find: [['warn', 'Shelf life ends in 12 days. Use this batch first.'], ['ok', 'Test certificate is on file.']], next: 'Move the batch to the front of the pick list.' },
      { c: ['B-0188', 'Gear housing blank', '240', 'Job worker', ['Job Work', 'orange']], facts: [['Job worker', 'Delta Machining'], ['Return due', '13/11/2026']],
        find: [['warn', 'Return is due in 3 days. The challan is not reconciled.'], ['ok', 'Quantity sent matches the challan.']], next: 'Remind the job worker and reconcile the challan on return.' },
      { c: ['B-0185', 'Shaft coupling', '300', 'Stores B', ['Active', 'green']], facts: [['Received', '28/10/2026'], ['Shelf life ends', 'Not applicable']],
        find: [['ok', 'Stock matches the last count.']], next: 'No action needed.' },
      { c: ['B-0179', 'Cover plate', '80', 'Quarantine', ['Quality Hold', 'red']], facts: [['Received', '20/10/2026'], ['Hold reason', 'Dimension check']],
        find: [['warn', 'Linked to WO-2229, which is on hold.'], ['ok', 'Hold is recorded with a reason.']], next: 'Decide: release, rework or return to the supplier.' }
    ]
  },
  qua: {
    label: 'Quality', logo: 'assets/3.Quality.svg', accent: TEAL, crumb: 'Assure', title: 'Corrective Actions', view: 'All Corrective Actions', newLabel: 'New Corrective Action',
    kpis: [['Open corrective actions', '9', 'blue', null, '+2', 'up', '3 due this week'], ['Supplier requests', '4', 'orange', null, '+1', 'down', 'awaiting reply'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Action', 'Subject', 'Method', 'Status', 'Due'],
    rows: [
      { c: ['CA-0214', 'Solder bridging, Line 2', '8D', ['Root cause', 'orange'], '20/11/2026'], facts: [['Linked lot', 'B-0192'], ['Supplier', 'Mehta Castings']],
        find: [['warn', 'The same defect was found in two other lots from this supplier.'], ['warn', 'The containment step has no owner.'], ['ok', 'Customer response clock is on track.']],
        next: 'Assign a containment owner and add the supplier to this action.' },
      { c: ['CA-0211', 'Dimension out of limit', '8D', ['Verification', 'blue'], '15/11/2026'], facts: [['Linked order', 'WO-2229'], ['Owner', 'S. Nair']],
        find: [['ok', 'Root cause is recorded with evidence.'], ['ok', 'Effectiveness check is scheduled.']], next: 'No action needed.' },
      { c: ['CA-0207', 'Missing test certificate', 'Supplier', ['Open', 'neutral'], '12/11/2026'], facts: [['Supplier', 'Sai Fasteners'], ['Raised', '29/10/2026']],
        find: [['warn', 'The supplier has not replied and the response date has passed.']], next: 'Send a reminder and review the supplier score.' },
      { c: ['CA-0199', 'Label misprint', 'Internal', ['Closed', 'green'], '05/11/2026'], facts: [['Linked lot', 'B-0176'], ['Closed on', '04/11/2026']],
        find: [['ok', 'Effectiveness check passed.']], next: 'No action needed.' }
    ]
  },
  pm: {
    label: 'Project Management', logo: 'assets/3.Project.svg', accent: TEAL, crumb: 'Deliver', title: 'Projects', view: 'All Projects', newLabel: 'New Project',
    kpis: [['Active projects', '11', 'blue', null, '+1', 'up', '2 at a stage gate'], ['Committed cost', '₹1,48,20,000.00', 'orange', null, '+6.4%', 'up', 'of ₹1,62,00,000.00 budget'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Project', 'Name', 'Type', 'Stage', 'Due'],
    rows: [
      { c: ['PRJ-031', 'Controller board, new product', 'NPI', ['Gate 3', 'orange'], '30/12/2026'], facts: [['Budget', '₹42,00,000.00'], ['Actual and committed', '₹38,70,000.00']],
        find: [['warn', 'Committed cost is at 92% of budget with two tasks still open.'], ['warn', 'A purchase order for the enclosure is later than the milestone needs.'], ['ok', 'First-article tasks are on plan.']],
        next: 'Review the budget with the project owner before the stage gate.' },
      { c: ['PRJ-028', 'Test fixture, engineer to order', 'ETO', ['Build', 'blue'], '18/12/2026'], facts: [['Budget', '₹18,50,000.00'], ['Billing milestone', '50% on 01/12/2026']],
        find: [['ok', 'Cost is within budget.'], ['ok', 'Billing milestone is on plan.']], next: 'No action needed.' },
      { c: ['PRJ-025', 'Second line set-up', 'Plant', ['Plan', 'neutral'], '28/02/2027'], facts: [['Budget', '₹1,01,50,000.00'], ['Tasks', '46']],
        find: [['warn', 'Two tasks depend on equipment with no purchase order yet.']], next: 'Raise the requests for the equipment so the dates hold.' },
      { c: ['PRJ-022', 'Customer site installation', 'Install', ['Complete', 'green'], '05/11/2026'], facts: [['Budget', '₹6,80,000.00'], ['Final cost', '₹6,41,000.00']],
        find: [['ok', 'Final cost is recorded against the budget.']], next: 'No action needed.' }
    ]
  },
  books: {
    label: 'Books', logo: 'assets/2.Books.png', accent: PINK, crumb: 'Purchases', title: 'Bills', view: 'All Bills', newLabel: 'New Bill',
    kpis: [['Payables', '₹16,00,000.00', 'orange', null, '−4.1%', 'down', '12 bills due'], ['Receivables', '₹12,00,000.00', 'purple', null, '+8.2%', 'up', '7 overdue'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Bill', 'Supplier', 'Amount', 'Status', 'Due'],
    rows: [
      { c: ['BILL-0381', 'Mehta Castings', '₹4,81,440.00', ['Pending Approval', 'orange'], '20/11/2026'], facts: [['Order', 'PO-7710'], ['Terms', '30 days']],
        find: [['warn', 'Check whether tax deducted at source applies to this bill.'], ['ok', 'Matches PO-7710 and the goods receipt.']],
        next: 'Confirm the deduction treatment, then approve the bill.' },
      { c: ['BILL-0377', 'Sai Fasteners', '₹92,300.00', ['Fully Paid', 'green'], '05/11/2026'], facts: [['Order', 'PO-7708'], ['Paid on', '04/11/2026']],
        find: [['ok', 'Payment matched to the bank line.']], next: 'No action needed.' },
      { c: ['BILL-0372', 'Kaveri Steels', '₹12,40,000.00', ['Overdue', 'red'], '01/11/2026'], facts: [['Order', 'PO-7705'], ['Overdue by', '9 days']],
        find: [['warn', 'Bill is overdue. Early-payment discount has lapsed.'], ['ok', 'Supplier tax details are verified.']], next: 'Schedule payment this week.' },
      { c: ['BILL-0369', 'Orion Tooling', '₹58,750.00', ['Approved', 'teal'], '15/11/2026'], facts: [['Order', 'PO-7701'], ['Terms', '30 days']],
        find: [['ok', 'Matches order and receipt.']], next: 'No action needed.' }
    ]
  }
};

// Books is the first release, so it leads every list
const KEYS = ['books', 'inv', 'pro', 'plm', 'mes', 'qua', 'pm'];

const app = $('app'), rail = $('rail'), tbody = $('tbody'), thead = $('thead'), qv = $('qv'), drawer = $('drawer'), ov = $('ov'), toastEl = $('toast');
let current = KEYS[0], selected = null, clickTimer = null, toastTimer = null;

const icon = (n, cls = '') => `<svg class="i ${cls}"><use href="#i-${n}"/></svg>`;
const badge = ([t, tone]) => `<span class="badge ${tone}${tone === 'outline' ? '' : ' dot'}">${t}</span>`;

function buildRail() {
  rail.innerHTML = `<img class="mark" src="assets/Scutoid_Mark_Vector.svg" alt="Scutoid">` +
    KEYS.map(k => { const a = APPS[k]; return `<button data-app="${k}" aria-label="${a.label}" title="${a.label}"><img src="${a.logo}" alt=""><span>${a.label}</span></button>`; }).join('');
  rail.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { render(b.dataset.app); demoStep(2); }));
}

function render(key) {
  current = key; const a = APPS[key];
  app.style.setProperty('--brand', a.accent.brand);
  app.style.setProperty('--brand-dark', a.accent.dark);
  app.style.setProperty('--brand-light', a.accent.light);
  app.style.setProperty('--brand-fg', a.accent.fg);
  rail.querySelectorAll('button').forEach(b => {
    if (b.dataset.app === key) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
  $('crumb').textContent = a.crumb; $('ptitle').textContent = a.title;
  $('viewName').textContent = a.view; $('newLabel').textContent = a.newLabel;
  $('kpis').innerHTML = a.kpis.map(([label, val, tone, ic, delta, dir, note]) => `
    <div class="kpi"><div class="kpi-top"><span>${label}</span><div class="tile sm ${tone}">${icon(ic || 'file')}</div></div>
    <strong>${val}</strong><div class="kpi-foot"><span class="badge outline ${dir}">${icon(dir === 'up' ? 'up' : 'down')}${delta}</span><small>${note}</small></div></div>`).join('');
  const last = a.cols.length - 1;
  thead.innerHTML = `<tr>${a.cols.map((c, i) => `<th class="${i === last ? 'col-x' : ''}">${c}</th>`).join('')}</tr>`;
  tbody.innerHTML = a.rows.map((r, ri) => `<tr tabindex="0" data-i="${ri}" aria-selected="false">${r.c.map((v, i) =>
    `<td class="${i > 0 && !Array.isArray(v) ? 'sub' : ''} ${i === last ? 'col-x' : ''}">${Array.isArray(v) ? badge(v) : v}</td>`).join('')}</tr>`).join('');
  tbody.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', () => { clearTimeout(clickTimer); clickTimer = setTimeout(() => toggleRow(+tr.dataset.i), 200); });
    tr.addEventListener('dblclick', () => { clearTimeout(clickTimer); toast('Double click opens the full record on its own page.'); });
    tr.addEventListener('keydown', e => { if (e.key === 'Enter') toggleRow(+tr.dataset.i); });
  });
  closeQV();
}

function toggleRow(i) { selected === i ? closeQV() : openQV(i); }

function openQV(i) {
  selected = i; const a = APPS[current], r = a.rows[i];
  tbody.querySelectorAll('tr').forEach(tr => tr.setAttribute('aria-selected', +tr.dataset.i === i));
  const flags = r.find.filter(f => f[0] === 'warn').length;
  qv.innerHTML = `<div class="qv-in">
    <div class="qv-head"><img src="${a.logo}" alt=""><div><h5>${r.c[0]}</h5><p>${r.c[1]}</p></div>
      <button class="ib" id="qvExp" aria-label="Open full record" title="Open full record">${icon('expand')}</button>
      <button class="ib" id="qvX" aria-label="Close" title="Close">${icon('x')}</button></div>
    <div class="panel">${r.facts.map(([l, v]) => `<div class="lv"><span>${l}</span><b>${v}</b></div>`).join('')}</div>
    <div class="panel"><h6>${icon('sparkles')}Compliance AI ${flags ? `<span class="badge orange dot">${flags} to review</span>` : `<span class="badge green dot">All clear</span>`}</h6>
      <div class="finds">${r.find.map(([t, x]) => `<div class="find ${t}"><span class="dotc">${icon(t === 'ok' ? 'check' : 'alert')}</span><span>${x}</span></div>`).join('')}</div></div>
    <div class="qv-act">${flags ? `<button class="btn btn-t2 sm" id="qvReview">Review Findings</button>` : ''}<a class="inline" href="#experience" id="qvFull">View Full Entry</a></div></div>`;
  qv.classList.add('open');
  $('qvX').onclick = closeQV;
  $('qvExp').onclick = $('qvFull').onclick = e => { e.preventDefault(); toast('The full record opens on its own page in the application.'); };
  const rv = $('qvReview'); if (rv) rv.onclick = openDrawer;
  demoStep(rv ? 3 : 2.5);
}

function closeQV() {
  selected = null; qv.classList.remove('open');
  tbody.querySelectorAll('tr').forEach(tr => tr.setAttribute('aria-selected', 'false'));
}

function openDrawer() {
  const r = APPS[current].rows[selected];
  drawer.innerHTML = `
    <div class="dh"><h5>Review Findings</h5><button class="ib" id="dX" aria-label="Close">${icon('x')}</button></div>
    <div class="db">
      <div class="dsec"><h6>${r.c[0]} · ${r.c[1]}</h6><div class="finds">${r.find.map(([t, x]) => `<div class="find ${t}"><span class="dotc">${icon(t === 'ok' ? 'check' : 'alert')}</span><span>${x}</span></div>`).join('')}</div></div>
      <div class="dsec"><h6>Suggested next step</h6><p style="margin:0;color:var(--fg)">${r.next}</p><p>Prepared by Compliance AI. Nothing changes until you approve.</p></div>
      <div class="dsec"><h6>Signed approval</h6>
        <label class="fld">Approval note<input type="text" placeholder="Add a note for the record"></label>
        <label class="chk"><input type="checkbox" id="dChk"><span>I have reviewed these findings and approve the suggested next step.</span></label></div>
    </div>
    <div class="df"><button class="btn btn-t4" id="dCancel">Cancel</button><button class="btn btn-t1" id="dOk" disabled>Sign and Approve</button></div>`;
  drawer.setAttribute('aria-hidden', 'false'); drawer.classList.add('on'); ov.classList.add('on');
  $('dX').onclick = $('dCancel').onclick = closeDrawer;
  $('dChk').onchange = e => { $('dOk').disabled = !e.target.checked; };
  $('dOk').onclick = () => { closeDrawer(); toast('Signed approval recorded with the record.', true); demoStep(5); };
  $('dX').focus(); demoStep(4);
}
function closeDrawer() { drawer.classList.remove('on'); ov.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); }
ov.addEventListener('click', closeDrawer);
document.addEventListener('keydown', e => { if (e.key === 'Escape') { if (drawer.classList.contains('on')) closeDrawer(); else if (document.querySelector('.frame.max')) setMax(false); else if (selected !== null) closeQV(); } });

function toast(text, ok) {
  toastEl.innerHTML = `${icon(ok ? 'check' : 'sparkles')}<span>${text}</span>`;
  toastEl.classList.add('on'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('on'), 3500);
}


/* ---------- Product detail + secondary navigation ---------- */
const PD = {
  inv: { tag: 'A stock figure you can trust.',
    overview: 'Inventory gives you multi-location stock with bins, lots and serials, material planning, valuation and the statutory documents for every movement, all from one record. Quotes read its stock and costs, and Procurement buys from its shortages.',
    points: ['Lots, serials and bins by barcode, including reels, cut tape and moisture-sensitive parts', 'Material planning, kitting, build orders and despatch', 'Valuation by first-in-first-out or weighted average, with landed cost', 'Job work out and back, with the GST job-work return', 'The Planning Agent (planned): turns each planning run into a drafted plan for a planner to approve'],
    uses: [['Know what you have', 'See stock by location, lot and serial, and what is held for a customer or a job worker.'], ['Plan material on live stock', 'See shortages, build orders and what is clear to build, with the reasons explained.'], ['Track job work both ways', 'Follow goods out to a job worker, reconcile what comes back and keep customer-owned stock separate.']],
    faqs: [['Can I start with Inventory alone?', 'Yes. Every product is complete on its own and shares one data model, so you can add the others later without moving data.'], ['What does the Planning Agent do?', 'It is planned to group planning exceptions, explain them and draft a plan. A planner approves it. The agent suggests, drafts and checks; people decide.'], ['Does it cover job work?', 'Yes. Goods out and back are tracked against a challan, and the job-work return is generated from the record.']] },
  pro: { tag: 'Buy the right parts, at the right price, on time.',
    overview: 'Procurement runs requests, supplier quotes, purchase orders, receipts and supplier records on the same record as your quotes and stock. Bills are matched to the order and receipt before payment.',
    points: ['Requisition to quote request to purchase order, with acknowledgements', 'Supplier onboarding with GSTIN, PAN, Udyam and bank details', 'Three-way match of order, receipt and bill, and the legal payment limit for small suppliers', 'Import papers and duty held in landed cost', 'The Purchase Agent (planned): finds shortages, compares quotes and drafts purchase orders for approval'],
    uses: [['Buy from the shortage list', 'Raise purchase orders for what the build needs, from the parts list and the plan.'], ['Compare quotes side by side', 'Put supplier quotes next to each other before you order.'], ['Match before you pay', 'Catch differences between order, receipt and bill before a bill is approved.']],
    faqs: [['Is Procurement available now?', 'Not yet. It is in development. Scutoid Books is the first release of Scutoid Works, and the other products follow it.'], ['What does the Purchase Agent do?', 'It is planned to find shortages, compare quotes and draft purchase orders. A person approves every order.'], ['Does it work with my accounts?', 'It is designed to post to Scutoid Books, so an approved bill needs no second entry.']] },
  plm: { tag: 'Design and change.',
    overview: 'PLM gives you one controlled product record, released right first time. Engineering changes show their effect on live stock, open orders and work in progress before anyone approves them.',
    points: ['Controlled items and multi-level parts lists with revisions and where-used', 'Engineering change, with impact shown before approval', 'Approved manufacturer and source lists, and compliance records', 'A vault for design files, with CAD connectors', 'First-article packs and new product introduction checklists'],
    uses: [['Release a change safely', 'See the stock, orders and work in progress a revision touches before you approve it, and set the date or serial number it starts from.'], ['Keep one released revision', 'Purchasing, stores and the shop floor all work from the same current revision.'], ['Pack up a first article', 'Collect the records a customer expects for a new product.']],
    faqs: [['Do I need PLM to have a parts list?', 'No. A basic parts list and routing are in the shared foundation for every customer. PLM adds change control, approval and release to those same records, with no data move.'], ['Does PLM have an agent?', 'No agent is tied to PLM. The other Scutoid Agents use PLM records, and PLM has its own Assisted and Delegated AI actions.'], ['Does Scutoid replace CAD?', 'No. Design authoring is not part of Scutoid. PLM connects to your CAD tools and holds the files.']] },
  mes: { tag: 'Run and trace production.',
    overview: 'MES puts the shop floor on the one record. Orders become work orders on routings, scheduled against capacity, run with work instructions at the station and traced down to the parts that went in.',
    points: ['Work orders, dispatch lists and finite scheduling', 'Work instructions at the station, with checks against limits', 'Material issue, backflush, work in progress and genealogy', 'Kitting by reel, feeder verification, panel serials and the repair loop', 'The Shop-floor Voice Assistant (planned): reads instructions aloud and turns a spoken report into one transaction the operator confirms'],
    uses: [['Trace a defect in under an hour', 'Go back from a finished board to the lot, reel, operation and operator, and forward to who received it.'], ['Run the day’s work orders', 'See what is released, in progress, on hold and due, against real capacity.'], ['Know the actual cost', 'See work in progress value and actual cost per work order.']],
    faqs: [['Does MES need the other products?', 'No. Every product works alone and they connect when used together.'], ['Does Scutoid program or control my machines?', 'No. Machine programming and control are not part of Scutoid. It connects to machines to read counts, states and faults.'], ['Can operators work by voice?', 'The Shop-floor Voice Assistant is planned. Operators confirm each transaction. Voice is English only at launch.']] },
  qua: { tag: 'Contain it, fix it, keep it fixed.',
    overview: 'Quality adds closed-loop quality for regulated and export work. Basic inspections, non-conformances and controlled documents are already in the shared foundation; Quality adds the actions that make sure a problem stays fixed, across your firm and your suppliers.',
    points: ['Corrective and preventive action, including 8D, with effectiveness checks', 'Supplier quality: requests, scorecards, certificates and suspect-counterfeit handling', 'Audits, with checklists, findings and reports', 'Statistical process control with charts, rules and reaction plans', 'The Quality Agent (planned): drafts non-conformances and 8Ds, and reads certificates and complaints, for people to complete and approve'],
    uses: [['Close the loop on a defect', 'One record links the defect, its lot, its process and its supplier through to closure.'], ['Hold suppliers to account', 'Send corrective action requests, track replies and see a quality score.'], ['Be ready for an audit', 'Keep programmes, findings and evidence in one place.']],
    faqs: [['Do I need Quality for inspections?', 'No. Basic quality is in the shared foundation for every customer. Quality adds corrective action, supplier quality, audits and process control.'], ['What does the Quality Agent do?', 'It is planned to draft records and summaries from certificates, complaints and traces. People complete and approve them.'], ['Is it for regulated work?', 'It is designed for regulated and export work. A regulated mode is planned, and selling it to some regulated segments waits until it is opened.']] },
  pm: { tag: 'Projects on plan and on budget.',
    overview: 'Project Management runs the work that does not fit one order, such as a new product, a machine built to order or a new line, on the same record as your quotes, purchases, stock and builds. Cost arrives as it happens, not at month end.',
    points: ['Tasks, dependencies, milestones and stage gates', 'Templates for new product introduction, plant set-up and engineer-to-order work', 'Budget against commitments against actual cost, from orders, time and work orders', 'Weekly timesheets and billing milestones', 'A simple portfolio list across projects'],
    uses: [['See cost the moment it commits', 'A purchase order, a receipt or approved time shows against the project budget straight away.'], ['Run a new product launch', 'Use a template with stage gates, then link tasks to real work.'], ['Bill on milestones', 'Raise invoices when a milestone is reached.']],
    faqs: [['Is it a general task tool?', 'It is built for manufacturers, so projects link to the orders, purchases, stock and builds behind them.'], ['Do I need it for every order?', 'No. Use it where an order is a project. Ordinary orders run without it.'], ['Does it post to the books?', 'Billing and cost are designed to post to Scutoid Books.']] },
  books: { tag: 'We prepare the books. You make the calls.',
    overview: 'Books is accounting, tax and close on one ledger, and the first release of Scutoid Works. It starts with India. Your team can do the work with AI help (Assisted), or let Scutoid prepare it for approval (Delegated). Either way a person posts, files and pays. As the other Works products arrive, their orders, receipts and stock are designed to post to the same books.',
    points: ['Quotes, invoices, bills, expenses, receipts and payments', 'Bank feeds and statements, matched and reconciled', 'GST, e-invoices, e-way bills and TDS, with returns prepared for you to file', 'Stock, fixed assets and India payroll on the same ledger', 'Month-end close, financial statements, budgets and a cash-flow forecast', 'A free workspace for accountants, with each client’s consent', 'A phone app for approvals, and for capturing receipts even when offline', 'English, Hindi and other Indian languages, on screen and on documents'],
    uses: [['Clear the bill inbox', 'Bills arrive by email, upload or phone and become drafts with the supplier, account and tax filled in. Possible duplicates are held for you to check.'], ['Prepare the GST return', 'Books builds the return from your entries, matches your bills to the portal’s records and explains each difference. A named person files it.'], ['Close the month', 'Accruals, depreciation and checks are drafted as one pack. You review the exceptions, then close the period.']],
    faqs: [['Is Books available now?', 'Not yet. It is in development, and it is the first release of Scutoid Works. India comes first.'], ['Can I move from Tally or another system?', 'That is planned for the first release, from Tally, Busy, Marg, Zoho Books, QuickBooks Online, Xero and spreadsheets. Your opening figures are compared with your old trial balance before you go live, and you can rehearse the move first.'], ['Does Books file returns or make payments by itself?', 'No. AI only drafts. A named person files every return and releases every payment, and Books never holds your money.'], ['Can my accountant work in it?', 'Yes. You give your accountant access to your books, choose what they can do and can end it at any time. Accountants are not charged for their workspace.'], ['Is the AI tax advice?', 'No. Books prepares from your records and the rules it holds. Judgement stays with you and your accountant.']] }
};
let activeP = null;
const goTo = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
document.querySelectorAll('#snTop button').forEach(b => b.addEventListener('click', () => goTo(b.dataset.go)));

function buildProducts() {
  const sp = document.getElementById('snProducts');
  sp.innerHTML = KEYS.map(k => `<button type="button" data-p="${k}">${APPS[k].label}</button>`).join('');
  sp.querySelectorAll('button').forEach(b => b.addEventListener('click', () => goTo('p-' + b.dataset.p)));
  document.getElementById('pdetail').innerHTML = KEYS.map(k => {
    const a = APPS[k], d = PD[k];
    return `<article class="pblock" id="p-${k}" data-p="${k}">
      <header class="phead"><img src="${a.logo}" alt="" width="56" height="56"><div><h3>${a.label}</h3><p>${d.tag}</p></div>${k === 'books' ? '<span class="badge pink dot">First release</span>' : ''}</header>
      <section id="p-${k}-overview" data-sec="overview"><h4>Overview</h4><div class="ov"><p>${d.overview}</p><ul class="ticks">${d.points.map(x => `<li>${x}</li>`).join('')}</ul></div></section>
      <section id="p-${k}-uses" data-sec="uses"><h4>Business uses</h4><div class="grid3">${d.uses.map(([t, x]) => `<article class="card pad"><h3>${t}</h3><p>${x}</p></article>`).join('')}</div></section>
      <section id="p-${k}-faq" data-sec="faq"><h4>FAQs</h4>${d.faqs.map(([q, x]) => `<details class="faq"><summary>${q}</summary><p>${x}</p></details>`).join('')}</section>
    </article>`;
  }).join('');
  activeP = null; updateSpy();
}

function mark(sel, attr, val) {
  document.querySelectorAll(sel).forEach(b => { if (b.dataset[attr] === val) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
}
function updateSpy() {
  const line = 170;
  let top = null;
  ['pflow', 'see-app', 'products'].forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) top = id; });
  mark('#snTop button', 'go', top);
  const sub = document.getElementById('snSub'); sub.hidden = top !== 'products';
  if (top !== 'products') { activeP = null; return; }
  const blocks = [...document.querySelectorAll('.pblock')]; let cur = null;
  blocks.forEach(b => { const r = b.getBoundingClientRect(); if (r.top <= line + 70 && r.bottom > line + 70) cur = b; });
  const key = cur ? cur.dataset.p : null;
  mark('#snProducts button', 'p', key);
  if (key !== activeP) {
    activeP = key;
    const act = document.querySelector(`#snProducts button[data-p="${key}"]`);
    if (act) { const strip = document.getElementById('snProducts'); strip.scrollLeft = act.offsetLeft - strip.clientWidth / 3; }
  }
}
let spyTick = false;
window.addEventListener('scroll', () => { if (spyTick) return; spyTick = true; requestAnimationFrame(() => { updateSpy(); spyTick = false; }); }, { passive: true });



/* ---------- Hero, flow and cards ---------- */
const ACC = { plm: '#2DA2B5', mes: '#2DA2B5', pro: '#2DA2B5', inv: '#2DA2B5', qua: '#2DA2B5', pm: '#2DA2B5', books: '#E84271' };
const META = {
  title: 'Scutoid Works', tag: 'Seven products · Six agents · One record',
  lead: 'AI-native operations software for small and mid-size manufacturers. It runs the whole business on one record, from design to accounting, with local compliance built in. Scutoid Books is the first release. Each team decides how much of the work AI does, and people make every decision.',
  flowTitle: 'One record, from first quote to final payment.', flowSub: 'Quote, design, plan, buy, make, deliver and account, with projects, quality and traceability running through every step. Books, at the end of the line, is being released first. Each product works alone; used together they share one data model, so nothing is typed twice.',
  flow: [['plm', 'Design', 'Parts lists, revisions and change'], ['inv', 'Plan and stock', 'Lots, serials and material planning'], ['pro', 'Buy', 'Quotes, orders and receipts'], ['mes', 'Make', 'Work orders and traceability'], ['qua', 'Assure', 'Corrective action and audits'], ['pm', 'Deliver', 'Projects on plan and budget'], ['books', 'Account', 'Cash, tax and close. First release']],
  cardsTitle: 'Seven products. Books comes first.', cardsSub: 'Start with Books and add the others as they arrive, without moving data. Quoting, basic quality, documents and the audit trail are in the shared foundation. Every product follows Scutoid’s AI Principles: AI that works inside the task, shows its reason, runs on the same record and leaves the decision to a person.'
};
function renderPage() {
  const m = META;
  $('phTitle').textContent = m.title; $('phTag').textContent = m.tag; $('phLead').textContent = m.lead;
  $('flowTitle').textContent = m.flowTitle; $('flowSub').textContent = m.flowSub;
  $('pcTitle').textContent = m.cardsTitle; $('pcSub').textContent = m.cardsSub;
  $('pChips').innerHTML = KEYS.map(k => `<button type="button" class="pchip" data-p="${k}"><img src="${APPS[k].logo}" alt="">${APPS[k].label}</button>`).join('');
  const fl = $('pFlow'); fl.style.setProperty('--n', m.flow.length);
  fl.innerHTML = m.flow.map(([k, step, d], i) => `<li><div class="node" style="--acc:${ACC[k]}"><img src="${APPS[k].logo}" alt=""></div><span class="step">Step ${i + 1}</span><b>${step}</b><small>${d}</small></li>`).join('');
  $('pCards').innerHTML = KEYS.map(k => {
    const d = PD[k], a = APPS[k];
    return `<article class="card pcard" style="--acc:${ACC[k]}"><div class="pcard-top"></div>
      <img class="pcard-logo" src="${a.logo}" alt="" width="56" height="56">
      <div class="pcard-body"><h3>${a.label}</h3><p class="ptag">${d.tag}</p>
        <ul class="ticks tight">${d.points.slice(0, 3).map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="pcard-foot"><span class="badge ${k === 'books' ? 'pink' : 'purple'} dot">${k === 'books' ? 'First release' : 'In development'}</span><button type="button" class="inline" data-p="${k}">Explore overview</button></div></div></article>`;
  }).join('');
  document.querySelectorAll('#pChips [data-p], #pCards [data-p]').forEach(b => b.addEventListener('click', () => goTo('p-' + b.dataset.p)));
}


/* ---------- Demo guide: steps, reset, full screen ---------- */
const HINTS = {
  1: 'Start by choosing a product in the left rail.',
  2: 'Now select any row in the table to preview it.',
  2.5: 'This one is all clear. Try a row marked to review.',
  3: 'Compliance AI found something. Choose Review Findings.',
  4: 'Read the findings, tick the box, then choose Sign and Approve.',
  5: 'Done. Your signed approval is recorded. Reset to try another product.'
};
function demoStep(n) {
  const cur = Math.min(Math.floor(n), 4);
  document.querySelectorAll('#demoSteps li').forEach(li => {
    const s = +li.dataset.s;
    li.classList.toggle('done', n >= 5 || s < cur);
    if (s === cur && n < 5) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current');
  });
  $('demoHint').textContent = HINTS[n] || '';
}
function setMax(on) {
  document.querySelector('.frame').classList.toggle('max', on);
  document.body.classList.toggle('demo-max', on);
  $('demoMax').setAttribute('aria-pressed', on); $('demoMax').textContent = on ? 'Exit Full Screen' : 'Full Screen';
}
$('demoMax').addEventListener('click', () => setMax(!document.querySelector('.frame.max')));
$('demoReset').addEventListener('click', () => { closeDrawer(); render(current); demoStep(2); });

/* Theme: the application preview can switch between light and dark */
function setAppMode(m) {
  app.classList.toggle('dark', m === 'dark');
  $('modeBtn').innerHTML = icon(m === 'dark' ? 'sun' : 'moon');
}
$('modeBtn').addEventListener('click', () => {
  setAppMode(app.classList.contains('dark') ? 'light' : 'dark');
});
$('newBtn').addEventListener('click', () => toast('New records open in a form drawer.'));

setAppMode('light');
buildRail(); render(KEYS[0]); renderPage(); buildProducts(); demoStep(2);
// ?p=books opens a product. Older links used p=fin for Finance, now Books.
const wantP = new URLSearchParams(location.search).get('p');
const startProduct = wantP === 'fin' ? 'books' : wantP;
if (KEYS.includes(startProduct)) setTimeout(() => goTo('p-' + startProduct), 60);

/* ---------- Product cards move sideways as the page scrolls (wide screens, motion allowed) ----------
   The row is pinned below the bars; each pixel scrolled down moves it one pixel left.
   Phones get a swipe row (CSS). Reduced motion keeps the grid. Keyboard focus scrolls the card into view. */
(() => {
  const hs = document.getElementById('pHs'), track = document.getElementById('pCards');
  if (!hs || !track) return;
  const pin = hs.querySelector('.hs-pin');
  const bar = document.createElement('div'); bar.className = 'hs-bar'; bar.setAttribute('aria-hidden', 'true'); bar.innerHTML = '<i></i>';
  pin.appendChild(bar);
  const wide = matchMedia('(min-width: 761px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  let dist = 0, top = 140, raf = 0;
  const barsBottom = () => {
    // header plus the floating section bar, which shows two rows (sections and product chips) over this part of the page
    const nav = document.querySelector('.nav');
    return (nav ? nav.getBoundingClientRect().height : 64) + 128;
  };
  const paint = () => {
    raf = 0;
    if (!hs.classList.contains('hs-on')) return;
    const x = Math.min(Math.max(top - hs.getBoundingClientRect().top, 0), dist);
    track.style.transform = 'translate3d(' + (-x) + 'px,0,0)';
    hs.style.setProperty('--hs-p', dist ? (x / dist).toFixed(4) : 0);
  };
  const layout = () => {
    hs.classList.remove('hs-on'); hs.style.height = ''; track.style.transform = '';
    if (!wide.matches || still.matches) return;
    hs.classList.add('hs-on');
    dist = Math.ceil(track.scrollWidth - hs.clientWidth);
    if (dist <= 8) { hs.classList.remove('hs-on'); track.style.transform = ''; return; }
    const h = pin.getBoundingClientRect().height;
    top = Math.round(Math.max(barsBottom(), (innerHeight - h) / 2));
    if (top + h > innerHeight) { hs.classList.remove('hs-on'); track.style.transform = ''; return; } // too short a window: keep the grid
    hs.style.setProperty('--hs-top', top + 'px');
    hs.style.height = (h + dist) + 'px';
    paint();
  };
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(paint); }, { passive: true });
  addEventListener('resize', layout);
  addEventListener('load', layout);
  wide.addEventListener('change', layout); still.addEventListener('change', layout);
  new MutationObserver(layout).observe(track, { childList: true });
  // Keyboard: bring a focused card into the visible part of the row
  track.addEventListener('focusin', ev => {
    if (!hs.classList.contains('hs-on')) return;
    const card = ev.target.closest('.pcard'); if (!card) return;
    const x = Math.min(Math.max(card.offsetLeft, 0), dist);
    // after the browser's own focus scrolling, move the page so the row shows this card
    setTimeout(() => scrollTo({ top: scrollY + hs.getBoundingClientRect().top - top + x, behavior: 'instant' }), 0);
  });
  layout();
})();
