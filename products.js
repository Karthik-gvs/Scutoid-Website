/* Products page: application demo, product cards and secondary navigation. Loads after product-data.js */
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


/* ---------- Secondary navigation ---------- */
const goTo = id => { const el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth' }); };
document.querySelectorAll('#snTop button').forEach(b => b.addEventListener('click', () => goTo(b.dataset.go)));

function mark(sel, attr, val) {
  document.querySelectorAll(sel).forEach(b => { if (b.dataset[attr] === val) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
}
function updateSpy() {
  const line = 170;
  let top = null;
  ['pflow', 'see-app', 'products'].forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) top = id; });
  mark('#snTop button', 'go', top);
}
let spyTick = false;
window.addEventListener('scroll', () => { if (spyTick) return; spyTick = true; requestAnimationFrame(() => { updateSpy(); spyTick = false; }); }, { passive: true });



/* ---------- Hero, flow and cards ---------- */
const ACC = { plm: '#2DA2B5', mes: '#2DA2B5', pro: '#2DA2B5', inv: '#2DA2B5', qua: '#2DA2B5', pm: '#2DA2B5', books: '#E84271' };
const META = {
  flowTitle: 'One record, from first quote to final payment.', flowSub: 'Quote, design, plan, buy, make, deliver and account, with projects, quality and traceability running through every step. Books, at the end of the line, is being released first. Each product works alone; used together they share one data model, so nothing is typed twice.',
  flow: [['plm', 'Design', 'Parts lists, revisions and change'], ['inv', 'Plan and stock', 'Lots, serials and material planning'], ['pro', 'Buy', 'Quotes, orders and receipts'], ['mes', 'Make', 'Work orders and traceability'], ['qua', 'Assure', 'Corrective action and audits'], ['pm', 'Deliver', 'Projects on plan and budget'], ['books', 'Account', 'Cash, tax and close. First release']],
  cardsTitle: 'Seven products. Books comes first.', cardsSub: 'Start with Books and add the others as they arrive, without moving data. Quoting, basic quality, documents and the audit trail are in the shared foundation. Every product follows Scutoid’s AI Principles: AI that works inside the task, shows its reason, runs on the same record and leaves the decision to a person.'
};
function renderPage() {
  const m = META;
  $('flowTitle').textContent = m.flowTitle; $('flowSub').textContent = m.flowSub;
  $('pcTitle').textContent = m.cardsTitle; $('pcSub').textContent = m.cardsSub;
  const fl = $('pFlow'); fl.style.setProperty('--n', m.flow.length);
  fl.innerHTML = m.flow.map(([k, step, d], i) => `<li><div class="node" style="--acc:${ACC[k]}"><img src="${APPS[k].logo}" alt=""></div><span class="step">Step ${i + 1}</span><b>${step}</b><small>${d}</small></li>`).join('');
  $('pCards').innerHTML = KEYS.map(k => `<article class="pcard pc-${k}">
      <div class="pc-head"><h3><a href="product.html?p=${k}">${APPS[k].label}</a></h3><span class="pc-arrow" aria-hidden="true"></span><p>${PD[k].tag}</p>${k === 'books' ? '<span class="badge pink dot">First release</span>' : ''}</div>
      <div class="pc-pic" aria-hidden="true">${PIC[k]}</div></article>`).join('');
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

$('newBtn').addEventListener('click', () => toast('New records open in a form drawer.'));

// links from before the overviews moved: products.html?p=books now lives at product.html?p=books
if (askedFor('p')) location.replace('product.html?p=' + askedFor('p'));
// products.html?app=books opens the application preview on that product
buildRail(); render(askedFor('app') || KEYS[0]); renderPage(); updateSpy(); demoStep(2);
if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'instant' })); }
