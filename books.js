/* The board of Books functions (Karthik, 31 Dec 2026): on its page, and in a dialog that opens from each
   card on the Products page (Karthik, 1 Jan 2027). boards.js holds the boards for the software in Scutoid Works, shown the same two ways. Loads after product-data.js and the page's own script.
   It opens close on Banking, then pulls back to show every card. Picking a card moves in and lists its functions.
   The lists cover the 1,056 requirements in Books PRDs 02 to 14, and the platform PRDs in the last card. */
// the line under each board, here and on the page
const boardNote = k => `Examples with sample data. ${INFO[k].label} is in development${k === 'books' ? ', and these functions are planned for the first release in India unless marked otherwise' : BOARDS[k].some(a => a[0] === 'agent') ? ', and its AI agent is planned' : ''}.`;
(function () {
  const host = document.getElementById('bkFns');
  if (!host) return;
  const dlg = host.closest('dialog');
  host.hidden = false;
  const AREAS = [
    { id: 'bank', tone: 'blue', t: 'Banking', s: 'Every statement line is matched, explained or put in front of you.',
      f: ['Bank, credit card, cash, petty cash, wallet and loan accounts', 'Live bank feeds, with alerts before consent runs out', 'Statements read from CSV, Excel, PDF and bank formats, with repeated lines dropped', 'Lines matched to invoices, bills, transfers and settlements', 'Bank rules you approve once, with a log of what they posted', 'Reconciliation drafted, exceptions first', 'Statement balance proof, reconciliation report and undo', 'Possible duplicate payments, and payments made without an approved run', 'Cheque books, post-dated cheques and returned cheques', 'Cash counts, cash limits and petty cash floats', 'Payment files in your bank’s format, or a connected bank for release', 'Cash position across every account', 'Loans, working-capital limits, drawing power and covenants', 'Deposits, investments, currency exposure and forward contracts'],
      later: 'Account Aggregator feeds, and bank feeds for the UK, US and EU' },
    { id: 'ledger', tone: 'purple', t: 'Ledger and contacts', s: 'One double-entry ledger under every document.',
      f: ['Journals: manual, imported, recurring, reversing and memorandum', 'Journals drafted from a description and its evidence', 'Posted entries that never change, only get corrected', 'Trial balance, day book and suspense, tied to customer and supplier balances', 'Opening balances that must tie before you go live', 'Shared costs split by rule, and posted lines moved in bulk', 'Entries from other Scutoid Works software posted to the same books', 'A starter chart of accounts, with clean-up and merge', 'Accounts mapped to statutory and group layouts', 'Accrual or cash basis, plus management and tax adjustment books', 'Many currencies, with exchange gains, revaluation and translation', 'Customers and suppliers in one record, with GSTIN lookup and duplicate checks', 'Bank details that need a second person to change', 'Balance confirmations and party ledgers compared', 'Retention, and loans and guarantees between group companies'],
      later: 'Full parallel books, intercompany entries posted once, and party details for other countries' },
    { id: 'sales', tone: 'green', t: 'Sales', s: 'From quote to money received.',
      f: ['Quotes with revisions and customer acceptance, or drafted from an enquiry', 'Sales orders, part deliveries, delivery challans and proformas', 'Tax invoices, cash sales and export invoices, sent by email or link', 'Credit notes and debit notes, kept within the original invoice', 'Recurring invoices, instalments and late-payment charges', 'Projects, timesheets, billable expenses and project profit', 'Revenue contracts with recognition over time', 'Receipts, part payments, advances, refunds and TDS deducted by customers', 'Payment links, UPI and Bharat Connect', 'UPI AutoPay and e-NACH mandates', 'Reminders, statements, disputes and promises to pay', 'Credit limits, holds and write-offs, with no AI scoring of customers', 'Export realisation and invoice finance', 'A customer portal to view, accept, pay and send remittances'],
      later: 'Early-payment discounts, and SEPA, BACS and ACH direct debit' },
    { id: 'buy', tone: 'orange', t: 'Purchases and expenses', s: 'A bill arrives by email and becomes a draft to check.',
      f: ['Purchase requests, orders and goods receipts', 'Bills matched to orders and receipts, two-way or three-way', 'A bill inbox that reads each document and keeps its history', 'Duplicate and unusual bills flagged', 'Bills coded, approved, held or disputed', 'Supplier e-invoice and TDS checks', 'Pay-by dates and dues for MSME suppliers', 'Supplier credits, debit notes and advances', 'Bills of entry and landed cost on imports', 'Recurring bills and direct expenses', 'Supplier statements matched both ways, with aged payables', 'Payment runs drafted, approved, then released by a person', 'Cheques and remittance advice', 'MSME invoices paid through TReDS', 'Expenses with receipts, mileage and daily allowance', 'Employee advances and what is still open', 'A supplier portal for orders, invoices and confirmations'],
      later: 'Company-card matching and controls, and US and UK expense and payment flags' },
    { id: 'stock', tone: 'teal', t: 'Items and stock', s: 'A stock value that agrees with the ledger.',
      f: ['Goods, services, item groups, variants and kits', 'HSN and SAC codes suggested, for a person to confirm', 'Units, pack sizes and barcode lookup', 'Sales and purchase price lists, quantity breaks and bulk rate changes', 'Single-level assembly and disassembly', 'Several locations, with transfers and goods in transit', 'Batch, expiry and serial numbers, traced from supplier to customer', 'Weighted average, FIFO or specific cost', 'Receipts, deliveries and returns that move stock', 'Landed cost shared across items', 'Stock counts, count sheets read from a photo, and adjustments', 'Reorder levels, low-stock alerts and draft orders', 'Stock on hand, movement, ageing and valuation reports', 'Stock valued in Scutoid Inventory, and job work on a principal’s goods'],
      later: 'LIFO and US cost rules' },
    { id: 'gst', tone: 'pink', t: 'GST, TDS and e-invoicing', s: 'Returns drafted from the books and filed by your people.',
      f: ['GST worked out on each line, with place of supply and HSN or SAC', 'Reverse charge, advances, composition and exports under LUT', 'Input credit: eligibility, reversals, re-claims and time limits', 'Several GSTINs, input service distributors and marketplace operators', 'Job-work time limits and ITC-04', 'Export incentives, refund claims and tax demands', 'E-invoice numbers, QR codes, cancellation and the reporting deadline', 'E-way bills, vehicle changes and consolidated bills', 'GSTR-1, IFF, 1A, 3B, 4, 6, 7, 8 and CMP-08', 'Bills matched to GSTR-2B, with IMS actions and supplier follow-ups', 'GSTR-9 and 9C working papers', 'Filing by a named person, with the portal’s figures compared first', 'A calendar of every filing due', 'TDS and TCS: rates, thresholds and lower-deduction certificates', 'Challans, quarterly returns, corrections and certificates', 'Your annual information statement compared with the books'],
      later: 'VAT for the UK and EU, US sales tax and 1099s, UK CIS, and Peppol and other national e-invoicing' },
    { id: 'pay', tone: 'purple', t: 'Payroll', s: 'Pay runs drafted, then approved by a person.',
      f: ['Employee records, pay groups and salary structures', 'Minimum wage and Labour Code wage checks', 'Attendance, leave and overtime brought in by file or API', 'Pay runs with every change from last month explained', 'Arrears, loans, bonus, gratuity and leave encashment', 'Full and final settlement', 'PF, ESI, professional tax and labour welfare fund, by state', 'Salary TDS in the old or new regime, with declarations and proofs', 'Pay posted to the ledger and paid through a payment run', 'Payslips and employee self-service', 'PF, ESI and state files, Form 138 and Form 130', 'Payroll reports, mid-year start and journals from another payroll', 'Employee share plan accounting'],
      later: 'Payroll for the UK, the US and EU countries' },
    { id: 'assets', tone: 'blue', t: 'Fixed assets', s: 'From the purchase bill to the day it is sold.',
      f: ['An asset register with tags, locations and custodians', 'Bill lines that look like assets, flagged for you', 'Work in progress until the asset is ready for use', 'Straight-line, written-down value or usage-based depreciation', 'Monthly depreciation inside the close, and a forecast', 'Companies Act books and the income-tax block kept apart', 'Revaluation, impairment and components', 'Transfers, sales, scrapping and part disposals', 'Assets verified by phone scan', 'Schedules, statutory notes and an opening register'],
      later: 'Lease accounting, and tax depreciation for the UK, US and EU' },
    { id: 'close', tone: 'teal', t: 'Month-end close', s: 'A checklist that runs its own checks all month.',
      f: ['Close tasks with owners, order and automatic checks', 'The close drafted for you: accruals, schedules and depreciation', 'Unusual movements explained, and questions for the owner listed', 'Balance-sheet accounts reconciled', 'Periods locked by a person, with later changes reported', 'Closing stock, net realisable value and credit loss allowance', 'Year end, profit allocation, audit adjustments and adoption', 'Tax workings, current-tax provision and deferred tax', 'Revenue recognised each period', 'Evidence pack, control register and journal testing export', 'Days to close, tracked over time', 'Other Scutoid Works software checked against the ledger'],
      later: '' },
    { id: 'reports', tone: 'green', t: 'Reports and budgets', s: 'Every figure opens the entries behind it.',
      f: ['Profit and loss, balance sheet, cash flow and trial balance', 'Schedule III statements, notes and disclosures', 'Tax-audit data pack and help for the statutory audit', 'GST and tax reports', 'Combined group statements', 'Report packs with drafted commentary, sent on a schedule', 'Lender statements and non-profit reports', 'Budgets, scenarios and budget against actual', 'Rolling forecast and 13-week cash flow', 'Your own reports, built from plain words', 'Dashboards, KPIs, unusual-entry flags and a daily digest', 'Ask the books a question'],
      later: 'Group eliminations and minority interests, XBRL, budget checks on purchases, and filings for other countries' },
    { id: 'move', tone: 'orange', t: 'Moving to Books', s: 'Your old trial balance is matched before you switch.',
      f: ['From Tally, Busy, Marg, Zoho Books, QuickBooks Online, Xero or spreadsheets', 'Accounts, taxes and contacts mapped for you to approve', 'Start in the middle of a year', 'Open invoices and bills, stock, assets, payroll and bank items carried over', 'Past years kept to look back on, with attachments', 'Differences from the old trial balance explained', 'A rehearsal, then both systems side by side', 'Undo and run again any time before go-live', 'Move by yourself, with an accountant or with Scutoid'],
      later: 'QuickBooks Desktop and Sage' },
    { id: 'connect', tone: 'blue', t: 'Connections', s: 'Orders and payouts arrive as drafts.',
      f: ['Razorpay, Stripe and PayPal, using your own account', 'Shopify, WooCommerce, Amazon, Flipkart and Meesho', 'Shopify POS and daily point-of-sale totals', 'Returns, refunds, fees and marketplace TDS and TCS', 'Settlements tied to the payout in your bank', 'Zapier, Make and Power Automate', 'A log, health check and exceptions list for each connection', 'An app marketplace, private apps and AI assistants, each with your consent', 'Open API, webhooks and a test company'],
      later: 'Books beside another ledger, and more marketplaces and tills' },
    { id: 'mobile', tone: 'navy', t: 'Phone app', s: 'Approve, capture and look things up on iPhone or Android.',
      f: ['Bills and receipts captured by camera, even offline', 'Approvals, payment release and pay runs', 'Returns reviewed, approved and filed where the phone allows', 'Invoices created, spoken or typed, and sent', 'Contacts, items and comments', 'Stock counts and asset checks by scan', 'Payslips and self-service', 'Client jobs and time for accountants', 'Dashboards, alerts, widgets and Ask', 'English and Indian languages, with fingerprint or face unlock'],
      later: 'Extra device checks some tax authorities ask for' },
    { id: 'practice', tone: 'pink', t: 'For accountants', s: 'Every client’s work in one list.',
      f: ['Jobs raised from the return calendar', 'Clients who keep their books elsewhere', 'Work assigned by capacity, with late jobs flagged', 'Practice KPIs', 'Workpapers filled from client books, with review notes and sign-off', 'Locked audit files, kept as long as the rules ask', 'KYC, independence checks and engagement letters', 'Time, rate cards and work in progress', 'Fees, retainers and proposals', 'Client access given and ended by the client'],
      later: '' },
    { id: 'control', tone: 'navy', t: 'Control and AI', s: 'You decide who can do what, and how much AI drafts.',
      f: ['Roles, field rights, passkeys and single sign-on', 'Approval rules by amount, with a second person where it matters', 'An edit log on every change', 'Several companies, branches, GSTINs and period locks', 'AI off, Assisted or Delegated, for each team', 'A reason and source on every AI draft', 'Lists, saved views, bulk actions and undo', 'Keyboard entry, command palette and search', 'Custom fields, tags, cost centres and projects', 'Print and email templates, document numbering and files', 'Alerts and due-date reminders', 'Indian languages, number formats and state holidays', 'Tax rules kept up to date for your country', 'Personal data rights, backups and data kept in Mumbai', 'Import, and a full export when you leave', 'Set-up drafted from your business details', 'Screens that work by keyboard, on a phone and with a screen reader'],
      later: 'Balance sheets by branch' }
  ];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, narrow = matchMedia('(max-width:759px)'), sheet = matchMedia('(max-width:999px)');
  const r = (a, b) => `<p class="bk-r"><span>${a}</span><b>${b}</b></p>`, chip = (t, c) => `<em class="bk-chip ${c}">${t}</em>`;
  const V = {
  bank: `<div class="bk-gauge"><i class="bk-arc"></i><i class="bk-arc on"></i><b data-n="212">212</b><small>of 218 lines matched</small></div>${r('Left for you','6 lines')}`,
  ledger: `<table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr><tr><td>Purchases</td><td>4,08,000</td><td></td></tr><tr><td>Input GST</td><td>73,440</td><td></td></tr><tr><td>Mehta Castings</td><td></td><td>4,81,440</td></tr></table>`,
  sales: `<b class="bk-big">₹<span data-n="2171200">21,71,200</span></b><small>INV-3081 · Aarav Electronics</small><div class="bk-steps3"><i>Quote</i><i>Order</i><i>Invoice</i><i>Paid</i></div>`,
  buy: `<div class="bk-scan"><i></i><i></i><i></i><u></u></div>${r('Order PO-7710', chip('Matches','g'))}${r('Receipt GRN-2291', chip('Matches','g'))}`,
  stock: `<div class="bk-bars">${[70,45,86,62,24,78,54,90].map((h, i) => `<i style="--h:${h}%;--i:${i}"${h < 30 ? ' class="low"' : ''}></i>`).join('')}</div>`,
  gst: `${chip('Draft Ready','p')}${r('Tax on sales','₹3,31,200')}${r('Input credit','−₹2,18,640')}<p class="bk-r bk-tot"><span>To pay</span><b>₹<span data-n="112560">1,12,560</span></b></p>`,
  pay: `<b class="bk-big"><span data-n="42">42</span></b><small>people in this pay run</small><div class="bk-chips">${chip('PF','u')}${chip('ESI','b')}${chip('TDS','o')}${chip('PT','t')}</div>`,
  assets: `<svg class="bk-curve" viewBox="0 0 260 70" preserveAspectRatio="none"><path pathLength="1" d="M4 8C60 42 140 56 256 62"/></svg>${r('Value today','₹8,42,000')}`,
  close: `<ul class="bk-tk"><li>Bank reconciled</li><li>Accruals drafted</li><li>Depreciation run</li><li class="no">Closing stock</li></ul>`,
  reports: `<div class="bk-bars two">${[48,60,55,74,82].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div>${r('Profit, November','₹6,24,000')}`,
  move: `<div class="bk-mv"><span>Old books</span><i></i><span>Scutoid Books</span></div>${r('Difference','₹0')}`,
  connect: `<div class="bk-chips">${['Razorpay','Shopify','Amazon','Zapier'].map((x, i) => chip(x, 'bgou'[i])).join('')}</div>`,
  mobile: `<div class="bk-ph"><div class="bk-rc"><i></i><i></i><i></i></div>${chip('Bill captured','g')}</div>`,
  practice: `${r('Client A', chip('Draft Ready','g'))}${r('Client B', chip('Needs Review','o'))}`,
  control: `<ul class="bk-men"><li>Prepared by Scutoid</li><li>Checked by Asha</li><li class="on">Approved by Ravi</li></ul><span class="bk-sw"><i></i>Delegated</span>`
  };
  const SIZES = { bank: [300, 270], ledger: [300, 220], move: [300, 150], control: [220, 250], mobile: [220, 230], connect: [220, 160], gst: [300, 240], close: [300, 220], assets: [300, 180], pay: [220, 230], reports: [220, 240], practice: [220, 170], sales: [300, 220], buy: [300, 240], stock: [300, 180] };
  const BOOKS_WIDE = [['bank', 'ledger', 'move'], ['control', 'mobile', 'connect'], ['gst', 'close', 'assets'], ['pay', 'reports', 'practice'], ['sales', 'buy', 'stock']];
  const BOOKS_TALL = [['bank', 'gst', 'close', 'ledger', 'assets', 'move', 'stock', 'practice'], ['sales', 'pay', 'buy', 'control', 'reports', 'mobile', 'connect']];
  const board = host.querySelector('.bk-board'), cam = host.querySelector('.bk-cam'), panel = host.querySelector('.bk-panel'), veil = host.querySelector('.bk-veil');
  const GAP = 16; let L, open = null, timer, key, by, SIZE, WIDE, TALL, FIRST, cards;

  function load(k) {
    if (k === key) return;
    key = k; cards = {}; cam.innerHTML = ''; let pic = V;
    if (k === 'books') { by = Object.fromEntries(AREAS.map(a => [a.id, a])); SIZE = SIZES; WIDE = BOOKS_WIDE; TALL = BOOKS_TALL; }
    else {
      const A = BOARDS[k], id = A.map(a => a[0]);
      by = {}; SIZE = {}; pic = {}; A.forEach(([i, tone, t, s, f, w, h, v, wash]) => { by[i] = { t, s, f, tone: tone + (wash ? ' bk-wash' : '') }; SIZE[i] = [w, h]; pic[i] = v; });
      WIDE = [0, 2, 4, 6].map(i => id.slice(i, i + 2)); TALL = [[...id.slice(0, 2), ...id.slice(4, 6)], [...id.slice(2, 4), ...id.slice(6)]];
    }
    FIRST = WIDE[0][0]; draw(pic);
  }
  // tab order follows the board, column by column
  const draw = pic => WIDE.flat().forEach(id => {
    const a = by[id], d = document.createElement('button');
    d.type = 'button'; d.className = `bk-cd bk-${a.tone} k-${id}`; d.setAttribute('aria-expanded', 'false');
    d.innerHTML = `<strong>${a.t}</strong><span class="bk-v" aria-hidden="true">${pic[id]}</span>`;
    d.onclick = () => show(id); cam.append(d); cards[id] = d;
  });

  function place() {
    const cols = narrow.matches ? TALL : WIDE, p = {}; let x = 0, H = 0;
    cols.forEach(c => { let y = 0; const w = Math.max(...c.map(k => SIZE[k][0])); c.forEach(k => { p[k] = [x, y, w]; y += SIZE[k][1] + GAP; }); H = Math.max(H, y - GAP); x += w + GAP; });
    L = { p, W: x - GAP, H };
    Object.entries(p).forEach(([k, [px, py, w]]) => { const s = cards[k].style; s.width = w + 'px'; s.height = SIZE[k][1] + 'px'; s.setProperty('--x', px + 'px'); s.setProperty('--y', py + 'px'); });
    const pad = narrow.matches ? 24 : 56, wide = Math.min((board.clientWidth - pad) / L.W, 1.1), room = dlg && !sheet.matches ? board.closest('.bk-scroll').clientHeight - 92 : 0; // leaves the FAQs in sight below
    // in the dialog the whole board fits the height too, unless that would make it too small to read
    const k = room ? Math.max(Math.min(wide, (room - pad) / L.H), Math.min(wide, .56)) : wide;
    L.k = k; board.style.height = Math.round(L.H * k + pad) + 'px'; cam.style.width = L.W + 'px'; cam.style.height = L.H + 'px';
  }
  function look(s, x, y, ms) { cam.style.transitionDuration = (still ? 0 : ms) + 'ms'; cam.style.transform = `translate(${x}px,${y}px) scale(${s})`; }
  const all = ms => look(L.k, (board.clientWidth - L.W * L.k) / 2, (board.clientHeight - L.H * L.k) / 2, ms);
  function near(id, s, cx, cy, ms) { const [x, y, w] = L.p[id]; look(s, board.clientWidth * cx - (x + w / 2) * s, board.clientHeight * cy - (y + SIZE[id][1] / 2) * s, ms); }

  // figures count up once their card has landed
  function count(d, wait) {
    d.querySelectorAll('[data-n]').forEach(b => {
      const n = +b.dataset.n, t0 = performance.now() + wait; b.textContent = '0';
      const f = t => { const k = Math.min(1, Math.max(0, (t - t0) / 1100)); b.textContent = Math.round(n * (1 - (1 - k) ** 3)).toLocaleString('en-IN'); if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }
  function reveal(anim) {
    const order = Object.keys(L.p).sort((a, b) => (a === FIRST ? -1 : b === FIRST ? 1 : Math.hypot(...L.p[a]) - Math.hypot(...L.p[b])));
    order.forEach((id, i) => { const d = cards[id], wait = anim ? (i ? 620 + i * 80 : 60) : 0; d.style.setProperty('--d', wait + 'ms'); d.classList.add('in'); if (anim) count(d, wait + 250); });
    const these = Object.values(cards);
    if (anim) setTimeout(() => these.forEach(d => d.style.setProperty('--d', '0ms')), 2600);
  }
  function play() {
    clearTimeout(timer); place();
    if (still) { reveal(false); all(0); return; }
    Object.values(cards).forEach(d => d.classList.remove('in'));
    near(FIRST, narrow.matches ? 1.05 : 1.9, .5, narrow.matches ? .18 : .5, 0); void cam.offsetWidth;
    reveal(true); timer = setTimeout(() => { if (!open) all(2200); }, 750);
  }

  function show(id) {
    const a = by[id]; open = id; clearTimeout(timer);
    Object.entries(cards).forEach(([k, d]) => { d.classList.toggle('dim', k !== id); d.setAttribute('aria-expanded', String(k === id)); });
    panel.className = 'bk-panel open bk-' + a.tone; panel.setAttribute('aria-label', a.t);
    panel.innerHTML = `<button type="button" class="bk-x">Back to the Board</button><h3>${a.t}</h3><p>${a.s}</p><ul>${a.f.map((x, i) => `<li style="--i:${i}">${x}</li>`).join('')}</ul>${a.later ? `<div class="bk-later"><b>After the first release</b><p>${a.later}</p></div>` : ''}`;
    panel.scrollTop = 0; veil.classList.add('open');
    panel.querySelector('.bk-x').onclick = hide; panel.querySelector('.bk-x').focus({ preventScroll: true });
    if (dlg && !sheet.matches) board.closest('.bk-scroll').scrollTo({ top: 0, behavior: still ? 'auto' : 'smooth' });
    if (!sheet.matches) near(id, Math.min(1.7, board.clientHeight / SIZE[id][1] * .8), .27, .5, 900);
  }
  function hide(quiet) {
    const was = open; open = null; if (!was) return;
    Object.values(cards).forEach(d => { d.classList.remove('dim'); d.setAttribute('aria-expanded', 'false'); });
    panel.classList.remove('open'); veil.classList.remove('open'); if (quiet === true) return;
    cards[was].focus({ preventScroll: true }); all(900);
  }
  veil.onclick = hide;
  document.addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'Escape') { e.preventDefault(); hide(); } // in the dialog, the first Esc goes back to the board
    if (e.key === 'Tab' && sheet.matches) { e.preventDefault(); panel.querySelector('.bk-x').focus(); } // the sheet covers the page and holds one button
  });
  // focus on a card must not scroll the board under its frame
  board.addEventListener('scroll', () => { board.scrollTop = 0; board.scrollLeft = 0; });

  if (!dlg) {
    let seen = false;
    // product.js calls this when another page is chosen; a board already in view starts at once
    window.showBoard = k => { if (open) hide(true); clearTimeout(timer); load(k); place(); if (seen) play(); };
    load(askedFor('p') || KEYS[0]); place();
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !seen) { seen = true; play(); } if (!e.isIntersecting && e.intersectionRatio === 0 && !open) seen = false; }, { threshold: [0, .2] }).observe(board);
  }
  let w = innerWidth, wait;
  addEventListener('resize', () => { if (innerWidth === w || !board.clientWidth) return; w = innerWidth; clearTimeout(wait); wait = setTimeout(() => { if (open) hide(); place(); all(0); }, 150); });

  /* The dialog: the product's card itself grows into the board, and shrinks back into its place */
  if (!dlg) return;
  const links = document.querySelectorAll('#pCards h3 a, #hive a[href*="p="]'), root = document.documentElement, scroller = dlg.querySelector('.bk-scroll');
  function fill(k) {
    const name = k === 'books' ? 'Scutoid Books' : INFO[k].label, find = s => dlg.querySelector(s);
    find('.bk-top img').src = INFO[k].logo; find('#bkTitle').textContent = name;
    find('.caption').textContent = boardNote(k);
    find('#bkFaqs').innerHTML = PD[k].faqs.map(([q, a]) => `<details class="faq"><summary>${q}</summary><p>${a}</p></details>`).join('');
    const more = find('.bk-faqs>p a'); more.href = 'product.html?p=' + k; more.textContent = 'More about ' + INFO[k].label;
  }
  const from = () => { const c = (link.closest('.pcard') || link).getBoundingClientRect(), d = dlg.getBoundingClientRect(); return `inset(${Math.max(0, c.top - d.top)}px ${Math.max(0, d.right - c.right)}px ${Math.max(0, d.bottom - c.bottom)}px ${Math.max(0, c.left - d.left)}px round 16px)`; };
  const FULL = 'inset(0px 0px 0px 0px round 20px)';
  let moving = null, link = links[0];                        // the link that opened it: on the card, or on the drawing at the top
  function grow(back) {
    if (still) return Promise.resolve();
    if (moving) moving.cancel();
    const a = [{ clipPath: from() }, { clipPath: FULL }];
    moving = dlg.animate(back ? a.reverse() : a, { duration: back ? 380 : 560, easing: 'cubic-bezier(.32,.72,0,1)', fill: back ? 'forwards' : 'none' });
    return moving.finished.catch(() => {});
  }
  function openBoard() {
    if (dlg.open) return;
    const k = new URLSearchParams(link.getAttribute('href').split('?')[1]).get('p'); load(k); fill(k);
    root.style.setProperty('--bk-bar', innerWidth - root.clientWidth + 'px'); // the page must not shift when its scrollbar goes
    dlg.showModal(); root.classList.add('bk-lock'); scroller.scrollTop = 0; dlg.classList.add('on');
    grow(false); play();
    try { history.pushState({ board: 1 }, ''); } catch { /* no history here, so Close closes the board itself */ }
  }
  async function closeBoard() {
    if (!dlg.open || !dlg.classList.contains('on')) return;
    if (open) hide();
    dlg.classList.remove('on'); await grow(true);
    clearTimeout(timer); dlg.close(); if (moving) moving.cancel();
    root.classList.remove('bk-lock'); link.focus({ preventScroll: true });
  }
  // Close, Esc and a click outside all go through the browser's Back, so Back on a phone closes the board and not the page
  const leave = () => { if (history.state && history.state.board) history.back(); else closeBoard(); };
  if (history.state && history.state.board) history.replaceState(null, '');
  addEventListener('popstate', closeBoard);
  links.forEach(l => {
    l.setAttribute('aria-haspopup', 'dialog');
    l.addEventListener('click', e => { if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return; e.preventDefault(); link = l; openBoard(); });
  });
  dlg.querySelector('.bk-close').onclick = leave;
  dlg.addEventListener('cancel', e => { e.preventDefault(); leave(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) leave(); });
})();
