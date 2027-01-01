/* Products page: application demo, product cards and secondary navigation. Loads after product-data.js */
const $ = id => document.getElementById(id);
const root = document.documentElement;
/* ---------- Application glimpse (illustrative data) ---------- */
const APPS = {
  plm: {
    label: 'PLM', logo: 'assets/1.PLM.png', crumb: 'Design', title: 'Parts', view: 'All Parts', newLabel: 'New Part',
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
    label: 'MES', logo: 'assets/1.MES_Manufactoring.png', crumb: 'Manufacturing', title: 'Work Orders', view: 'All Work Orders', newLabel: 'New Work Order',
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
    label: 'Procurement', logo: 'assets/1.Procurement.png', crumb: 'Buy', title: 'Purchase Orders', view: 'All Orders', newLabel: 'New Order',
    kpis: [['Open orders', '38', 'blue', null, '+5', 'up', '₹62,40,000.00 committed'], ['Awaiting approval', '6', 'orange', null, '+2', 'down', 'oldest 3 days'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Order', 'Supplier', 'Amount', 'Status', 'Delivery'],
    rows: [
      { c: ['PO-7710', 'Mehta Castings', '₹4,81,440.00', ['Awaiting Approval', 'orange'], '24/11/2026'], facts: [['Item', 'Gear housing blank'], ['Terms', '30 days']],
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
    label: 'Inventory', logo: 'assets/1.Inventory.png', crumb: 'Stock', title: 'Batches', view: 'All Batches', newLabel: 'New Batch',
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
    label: 'Quality', logo: 'assets/3.Quality.svg', crumb: 'Assure', title: 'Corrective Actions', view: 'All Corrective Actions', newLabel: 'New Corrective Action',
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
    label: 'Project Management', logo: 'assets/3.Project.svg', crumb: 'Deliver', title: 'Projects', view: 'All Projects', newLabel: 'New Project',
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
    label: 'Books', logo: 'assets/2.Books.png', crumb: 'Purchases', title: 'Bills', view: 'All Bills', newLabel: 'New Bill',
    kpis: [['Payables', '₹16,00,000.00', 'orange', null, '−4.1%', 'down', '12 bills due'], ['Receivables', '₹12,00,000.00', 'purple', null, '+8.2%', 'up', '7 overdue'], ['AI flags', '2', 'purple', 'sparkles', '+1', 'down', 'to review']],
    cols: ['Bill', 'Supplier', 'Amount', 'Status', 'Due'],
    rows: [
      { c: ['BILL-0381', 'Mehta Castings', '₹4,81,440.00', ['Awaiting Approval', 'orange'], '20/11/2026'], facts: [['Order', 'PO-7710'], ['Terms', '30 days']],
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
  rail.innerHTML = `<div class="rail-top"><img src="assets/Scutoid_Mark_Vector.svg" alt=""><b>Scutoid Works</b></div>` +
    KEYS.map(k => { const a = APPS[k]; return `<button type="button" data-app="${k}"><img src="${a.logo}" alt=""><span>${a.label}</span></button>`; }).join('');
  rail.querySelectorAll('button').forEach(b => b.addEventListener('click', () => { render(b.dataset.app); demoStep(2); }));
}

const flagsOf = r => r.find.filter(f => f[0] === 'warn').length;
const isFigure = v => typeof v === 'string' && /^[₹\d][\d,.]*$/.test(v);

function render(key) {
  current = key; const a = APPS[key], last = a.cols.length - 1;
  rail.querySelectorAll('button').forEach(b => {
    if (b.dataset.app === key) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
  });
  $('crumb').textContent = a.crumb; $('ptitle').textContent = a.title; $('newLabel').textContent = a.newLabel;
  $('kpis').innerHTML = a.kpis.map(([label, val, , ic, delta, dir, note]) => `
    <div class="kpi"><span>${ic ? icon(ic, 'ai-mark') : ''}${label}</span><strong>${val}</strong><small><b>${delta}</b> ${note}</small></div>`).join('');
  const cls = (i, v) => [isFigure(v) ? 'num' : '', i === last ? 'col-x' : ''].join(' ').trim();
  thead.innerHTML = `<tr>${a.cols.map((c, i) => `<th scope="col" class="${cls(i, a.rows[0].c[i])}">${c}</th>`).join('')}</tr>`;
  tbody.innerHTML = a.rows.map((r, ri) => `<tr tabindex="0" data-i="${ri}">${r.c.map((v, i) =>
    `<td class="${cls(i, v)}">${Array.isArray(v) ? badge(v) : v}</td>`).join('')}</tr>`).join('');
  tbody.querySelectorAll('tr').forEach(tr => {
    tr.addEventListener('click', () => { clearTimeout(clickTimer); clickTimer = setTimeout(() => toggleRow(+tr.dataset.i), 200); });
    tr.addEventListener('dblclick', () => { clearTimeout(clickTimer); toast('Double click opens the full record on its own page.'); });
    tr.addEventListener('keydown', e => { if (e.key === 'Enter') toggleRow(+tr.dataset.i); });
  });
  const views = [[a.view, () => true], ['To Review', r => flagsOf(r) > 0], ['All Clear', r => !flagsOf(r)]];
  $('views').innerHTML = views.map(([n, f], i) => `<button type="button" data-v="${i}">${n}<em>${a.rows.filter(f).length}</em></button>`).join('');
  const show = v => {
    closeQV();
    $('views').querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String(i === v)));
    tbody.querySelectorAll('tr').forEach(tr => { tr.hidden = !views[v][1](a.rows[+tr.dataset.i]); });
    $('shown').textContent = a.rows.filter(views[v][1]).length + ' of ' + a.rows.length + ' shown';
  };
  $('views').querySelectorAll('button').forEach((b, i) => b.addEventListener('click', () => show(i)));
  show(0);
}

function toggleRow(i) { selected === i ? closeQV() : openQV(i); }

const findings = r => `<div class="finds">${r.find.map(([t, x]) => `<div class="find ${t}">${icon(t === 'ok' ? 'check' : 'alert')}<span>${x}</span></div>`).join('')}</div>`;
const aiTag = `<span class="ai-tag">${icon('sparkles', 'ai-mark')}AI’s Work</span>`;

function openQV(i) {
  selected = i; const a = APPS[current], r = a.rows[i], flags = flagsOf(r), st = r.c.findIndex(Array.isArray);
  tbody.querySelectorAll('tr').forEach(tr => tr.classList.toggle('on', +tr.dataset.i === i));
  // four key figures, ruled like the record page in the prototype
  const more = a.cols.map((c, n) => [c, r.c[n]]).filter(([, v], n) => n > 1 && !Array.isArray(v));
  qv.innerHTML = `<div class="qv-in">
    <div class="qv-head"><div>${badge(r.c[st])}<h3>${r.c[0]}</h3><p>${r.c[1]}</p></div>
      <button class="ib" id="qvExp" aria-label="Open full record" title="Open full record">${icon('expand')}</button>
      <button class="ib" id="qvX" aria-label="Close" title="Close">${icon('x')}</button></div>
    <dl class="keys">${[...more, ...r.facts].slice(0, 4).map(([l, v]) => `<div><dt>${l}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <div class="ai-box"><div class="ai-top">${aiTag}${flags ? `<span class="badge orange">${icon('alert')}Check</span>` : `<span class="badge green">${icon('check')}Ready</span>`}</div>${findings(r)}</div>
    <div class="qv-act">${flags ? '<button type="button" class="btn btn-t1" id="qvReview">Review and Decide</button>' : ''}<button type="button" class="btn btn-t4" id="qvLater">${flags ? 'Later' : 'Close'}</button></div></div>`;
  app.classList.add('open'); qv.classList.add('open');
  $('qvX').onclick = $('qvLater').onclick = closeQV;
  $('qvExp').onclick = () => toast('The full record opens on its own page in the application.');
  const rv = $('qvReview'); if (rv) rv.onclick = openDrawer;
  demoStep(rv ? 3 : 2.5);
}

function closeQV() {
  selected = null; app.classList.remove('open'); qv.classList.remove('open');
  tbody.querySelectorAll('tr').forEach(tr => tr.classList.remove('on'));
}

function openDrawer() {
  const r = APPS[current].rows[selected];
  drawer.innerHTML = `
    <div class="dh"><h3>Review and Decide</h3><button class="ib" id="dX" aria-label="Close">${icon('x')}</button></div>
    <div class="db">
      <p class="d-by">${icon('sparkles', 'ai-mark')}Prepared by Scutoid. A person approves.</p>
      <div class="d-rec"><b>${r.c[0]}</b><span>${r.c[1]}</span></div>
      <div class="ai-box"><h4>What Scutoid prepared</h4><p>${r.next}</p>${findings(r)}</div>
      <label class="fld">Approval note<input type="text" placeholder="Add a note for the record"></label>
      <label class="chk"><input type="checkbox" id="dChk"><span>I have reviewed these findings and approve the suggested next step.</span></label>
    </div>
    <div class="df"><button type="button" class="btn btn-t4" id="dCancel">Later</button><button type="button" class="btn btn-t1" id="dOk" disabled>Sign and Approve</button></div>`;
  drawer.setAttribute('aria-hidden', 'false'); drawer.classList.add('on'); ov.classList.add('on');
  $('dX').onclick = $('dCancel').onclick = closeDrawer;
  $('dChk').onchange = e => { $('dOk').disabled = !e.target.checked; };
  $('dOk').onclick = () => { closeDrawer(); toast('Signed approval recorded with the record.', true); demoStep(5); };
  $('dX').focus({ preventScroll: true }); demoStep(4);
}
function closeDrawer() { drawer.classList.remove('on'); ov.classList.remove('on'); drawer.setAttribute('aria-hidden', 'true'); setTimeout(() => { if (!drawer.classList.contains('on')) drawer.innerHTML = ''; }, 300); }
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
  ['products', 'see-app'].forEach(id => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= line) top = id; });
  mark('#snTop button', 'go', top);
}
let spyTick = false;
window.addEventListener('scroll', () => { if (spyTick) return; spyTick = true; requestAnimationFrame(() => { updateSpy(); spyTick = false; }); }, { passive: true });



/* ---------- Hero, flow and cards ---------- */
const META = {
  cardsTitle: 'One product for operations. One for accounts.', cardsSub: 'Scutoid Works runs design, buying, stock, production, quality and projects. Scutoid Books keeps the accounts, and comes first. They share one record, so nothing is typed twice and no data moves. Quoting, basic quality, documents and the audit trail are in the shared foundation. All of it follows Scutoid’s AI Principles: AI that works inside the task, shows its reason, runs on the same record and leaves the decision to a person.'
};
function renderPage() {
  const m = META;
  $('pcTitle').textContent = m.cardsTitle; $('pcSub').textContent = m.cardsSub;
  $('pCards').innerHTML = KEYS.map(k => `<article class="pcard pc-${k}">
      <div class="pc-head"><h3><a href="product.html?p=${k}">${APPS[k].label}</a></h3><span class="pc-arrow" aria-hidden="true"></span><p>${PD[k].tag}</p>${k === 'books' ? '<span class="badge pink dot">First release</span>' : ''}</div>
      <div class="pc-pic" aria-hidden="true">${PIC[k]}</div></article>`).join('');
}


/* ---------- Plug and play: Books in the middle, and six scutoids that lock around it, seen from above. Each has a pentagon on top and
   a hexagon underneath: its outer corner splits in two on the way down, and leaves the scutoid's small triangle ---------- */
(function () {
  const hive = $('hive'), IN = 66, SIDE = 136, TIP = 158, DEEP = 30, SPLIT = .42;                  // distances from the centre, height, where the corner splits
  const RING = [['inv', -60], ['pro', 0], ['mes', 60], ['qua', 120], ['pm', 180], ['plm', 240]];  // product, direction in degrees, in the order they arrive
  const at = (r, deg) => [r * Math.cos(deg * Math.PI / 180), r * Math.sin(deg * Math.PI / 180) * .84];
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t], down = p => [p[0], p[1] + DEEP];
  const shrink = (pts, by) => { const c = [0, 1].map(i => pts.reduce((s, p) => s + p[i], 0) / pts.length); return pts.map(p => mix(p, c, by / Math.hypot(p[0] - c[0], p[1] - c[1]))); };
  const poly = (cls, pts) => '<polygon class="' + cls + '" points="' + pts.map(p => p[0].toFixed(1) + ',' + p[1].toFixed(1)).join(' ') + '"/>';
  const outline = deg => [at(IN, deg - 30), at(SIDE, deg - 30), at(TIP, deg), at(SIDE, deg + 30), at(IN, deg + 30)];
  function solid(top, tip) {                       // the walls that face the viewer, then the lid
    let walls = '';
    top.forEach((a, i) => {
      const j = (i + 1) % top.length, b = top[j], side = b[1] - a[1];
      if (a[0] - b[0] < .5) return;
      walls += poly(side > 8 ? 'w-r' : 'w-l', [a, b, down(j === tip ? mix(b, a, SPLIT) : b), down(i === tip ? mix(a, b, SPLIT) : a)]);
    });
    if (tip >= 0 && top[tip][1] > -20) walls += poly('w-y', [top[tip], down(mix(top[tip], top[tip - 1], SPLIT)), down(mix(top[tip], top[tip + 1], SPLIT))]);
    return walls + poly('lid', top);
  }
  function piece(k, cls, i, c, body) {
    const words = INFO[k].label.split(' '), long = words.join('').length > 10, x = c[0] + (words.length > 1 ? 5 : long ? -3 : 0);
    return '<a class="' + cls + '" href="product.html?p=' + k + '" aria-label="' + INFO[k].label + '" style="--i:' + i + ';--x:' + (c[0] * .3).toFixed() + 'px;--y:' + (c[1] * .3).toFixed() + 'px">' + body
      + '<image href="' + INFO[k].logo + '" x="' + (c[0] - 15).toFixed(1) + '" y="' + (c[1] - 28).toFixed(1) + '" width="30" height="30"/>'
      + words.map((w, n) => '<text' + (long ? ' class="s"' : '') + ' x="' + x.toFixed(1) + '" y="' + (c[1] + 21 + (words.length > 1 ? n * 12.5 - 4 : 0)).toFixed(1) + '">' + w + '</text>').join(' ') + '</a>';
  }
  const all = RING.map(([k, deg], i) => { const c = at((IN + SIDE) / 2 + 3, deg); return { y: c[1], html: piece(k, 'sc-p ' + (i % 2 ? 'blue' : 'green'), i, c, solid(shrink(outline(deg), 2.8), 2)) }; });
  all.push({ y: .1, html: piece('books', 'sc-p core', 0, [0, 0], solid(shrink([30, 90, 150, 210, 270, 330].map(d => at(IN, d)), 2.8), -1)) });
  hive.innerHTML = '<svg viewBox="-164 -126 328 286">' + RING.map(([, deg], i) => '<g class="slot" style="--i:' + i + '">' + poly('', shrink(outline(deg), 4)) + '</g>').join('')
    + all.sort((a, b) => a.y - b.y).map(p => p.html).join('') + '</svg>';                           // the nearest is drawn last
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  hive.classList.add('wait');
  // plays each time it comes back into view
  new IntersectionObserver(es => {
    const r = es[es.length - 1].intersectionRatio;
    if (r >= .5) hive.classList.replace('wait', 'play'); else if (r === 0) hive.classList.replace('play', 'wait');
  }, { threshold: [0, .5] }).observe(hive);
})();


/* ---------- Demo guide: steps, reset, full screen ---------- */
const HINTS = {
  1: 'Start by choosing the software in the menu.',
  2: 'Now select any row in the table to preview it.',
  2.5: 'This one is all clear. Try a row marked to review.',
  3: 'Scutoid found something to check. Choose Review and Decide.',
  4: 'Read the findings, tick the box, then choose Sign and Approve.',
  5: 'Done. Your signed approval is recorded. Reset to try another.'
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

$('newBtn').addEventListener('click', () => toast('New records open in a full-width form.'));
app.querySelectorAll('[data-say]').forEach(b => b.addEventListener('click', () => toast(b.dataset.say)));

// links from before the overviews moved: products.html?p=books now lives at product.html?p=books
if (askedFor('p')) location.replace('product.html?p=' + askedFor('p'));
// products.html?app=books opens the application preview on that product
buildRail(); render(askedFor('app') || KEYS[0]); renderPage(); updateSpy(); demoStep(2);
if (location.hash) { const el = document.getElementById(location.hash.slice(1)); if (el) requestAnimationFrame(() => el.scrollIntoView({ behavior: 'instant' })); }

document.documentElement.classList.remove('filling');   // everything is drawn: see .filling in styles.css
