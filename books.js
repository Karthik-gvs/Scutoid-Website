/* The board of Books functions, taken from the menu of the Books prototype and nothing beyond it (Karthik, 1 Jan 2027): on its page, and in a dialog that opens from each
   card on the Products page (Karthik, 1 Jan 2027). boards.js holds the boards for the software in Scutoid Works, shown the same two ways. Loads after product-data.js and the page's own script.
   It opens close on Banking, then pulls back to show every card. Picking a card moves in and lists its functions.
   The lists cover the 1,056 requirements in Books PRDs 02 to 14, and the platform PRDs in the last card. */
// the line under each board, here and on the page
const boardNote = k => `Examples with sample data. ${INFO[k].label} is in development${k === 'books' ? ', and this is what its prototype covers' : BOARDS[k].some(a => a[0] === 'agent') ? ', and its AI agent is planned' : ''}.`;
(function () {
  const host = document.getElementById('bkFns');
  if (!host) return;
  const dlg = host.closest('dialog');
  host.hidden = false;
  const AREAS = [
    { id: 'home', tone: 'blue', t: 'Home', s: 'Cash, dues and your next decision on one page.',
      f: ['Today’s cash, with a forecast for the next two weeks', 'Receivables by age and payables by week', 'Money in and money out, month by month', 'Drafts, approvals and to-dos waiting for you', 'Charts arranged by how you work, which you can change or undo', 'Search, or ask Scutoid, from any page'] },
    { id: 'action', tone: 'teal', t: 'Action Center', s: 'Scutoid prepares. You decide.',
      f: ['Bills, bank lines, journals and reminders drafted for you', 'Each draft marked Ready, Check or Low, with the reason', 'Ready drafts reviewed together', 'Approvals for bills, payments, bank details and settings', 'To-dos for the next week or two, such as TDS due dates'] },
    { id: 'sales', tone: 'green', t: 'Sales', s: 'From quote to money received.',
      f: ['Quotes, followed until they are accepted, declined or converted', 'Sales orders, with what is left to deliver and invoice', 'Delivery notes, including goods sent for job work', 'Invoices with payment terms, price lists and a UPI QR code', 'Recurring invoices', 'Credit notes and debit notes against the original invoice', 'Receipts, applied to the invoices they pay', 'Payment reminders in stages, and who paid after one', 'Write-offs, with the name of the person who approved'] },
    { id: 'buy', tone: 'orange', t: 'Purchases', s: 'A bill arrives and becomes a draft to check.',
      f: ['Purchase orders, with approval', 'Goods receipt notes, matched to the order', 'Bills drafted from the supplier’s document', 'Likely duplicates, bills on hold and pay-by dates flagged', 'Supplier credits and debit notes', 'Recurring bills and expenses', 'Payments, from draft to approved, paid and reconciled', 'Supplier invoices accepted on a receivables exchange', 'Expenses with receipts, and advances still open'] },
    { id: 'proj', tone: 'purple', t: 'Projects', s: 'Time and billing for each customer job.',
      f: ['Projects with a customer and a manager', 'What is billed, and the time still to bill', 'Weekly timesheets, with billable hours', 'Timesheets submitted and approved'] },
    { id: 'bank', tone: 'blue', t: 'Banking', s: 'Every statement line is matched, explained or put in front of you.',
      f: ['Bank and cash accounts, with the lines left to reconcile', 'Reconciliation drafted for you, exceptions first', 'Bank statements by account and period', 'Bank transactions and transfers between accounts', 'Cheques issued, presented, cleared and stopped', 'Cash counts', 'Bank feeds, with the date each consent ends', 'Bank rules that sort lines by their description'] },
    { id: 'contacts', tone: 'orange', t: 'Contacts', s: 'Customers and suppliers, each in one record.',
      f: ['Customers, with GSTIN, receivable and overdue amounts', 'Suppliers, with TDS, MSME status and what you owe', 'Related parties', 'Leads, from new to converted', 'Statements sent, and whether the other side agrees', 'Possible duplicates to review'] },
    { id: 'items', tone: 'teal', t: 'Items', s: 'What you buy and sell, with the tax filled in.',
      f: ['Goods and services', 'HSN or SAC code, unit, rate and GST on each item', 'Price lists', 'Item groups', 'New items drafted from a supplier’s bill'] },
    { id: 'ledger', tone: 'purple', t: 'Accounting', s: 'One ledger under every document.',
      f: ['Journal entries, showing who prepared each one', 'Drafts, posted entries and reversals', 'Recurring journals', 'Chart of accounts, tied to each statement line', 'Accounts mapped to your statements', 'Allocation rules for shared costs'] },
    { id: 'gst', tone: 'pink', t: 'GST and e-invoicing', s: 'Returns drafted from the books and filed by your people.',
      f: ['An overview of every return and its due date', 'GST returns, from draft to review to filed', 'Bills matched to GSTR-2B, with IMS actions', 'Follow-ups drafted to suppliers who have not filed', 'E-invoices, with the IRN for each', 'E-way bills, with vehicle and expiry', 'Tax adjustments, self-invoices and vouchers', 'Electronic ledgers', 'Goods at job workers, and how long they have been there', 'Export incentives, LUT and operator collections', 'Tax codes, and HSN and SAC codes', 'Tax demands and refund claims'] },
    { id: 'tds', tone: 'blue', t: 'TDS and TCS', s: 'Tax deducted, paid and certified.',
      f: ['Deductions, by person and section', 'Challans due and paid', 'Quarterly returns', 'Certificates issued and still to issue', 'Lower-deduction certificates', 'Tax withheld by your customers', 'Transaction statements and the annual information statement'] },
    { id: 'reports', tone: 'green', t: 'Report Center', s: 'Every report in one place.',
      f: ['Profit and loss, balance sheet and cash flow', 'Schedule III statements, notes and MSME dues', 'Group statements', 'Receivables, payables, sales and purchases', 'Cash position and bank reconciliation', 'GST working papers and the HSN summary', 'Stock and fixed asset reports', 'Trial balance, general ledger and day book', 'Your own custom reports', 'Favourites and saved views, private or shared'] },
    { id: 'docs', tone: 'pink', t: 'Documents', s: 'Papers come in and are read for you.',
      f: ['Documents you upload or receive, in one list', 'The type and amount read from each one', 'Drafts prepared by Scutoid from them', 'The ones that need you, and the ones already filed'] },
    { id: 'admin', tone: 'navy', t: 'Admin Center', s: 'You decide who can do what, and how much AI does.',
      f: ['Users and roles, with the reason behind each permission', 'Accountant access, with an end date and regular reviews', 'Passkeys, single sign-on and signed-in devices', 'Scutoid support enters only when you approve', 'Approval rules by amount, and workflow rules', 'Accounting periods and locks', 'AI set to Off, Assisted or Delegated for each job', 'Limits on what may post without a person', 'Bank, payment gateway, sales channel and app connections', 'API keys and webhooks', 'Audit trail and AI action log', 'Import, export and privacy requests', 'Plan, usage and closing your account'] },
    { id: 'settings', tone: 'teal', t: 'Settings', s: 'Set up once, then change when you need to.',
      f: ['Your profile, alerts, quiet hours and display', 'Organisation profile, branches and GSTINs', 'Language and formats, industry and reporting framework', 'Default accounts, currencies and dimensions', 'Adjustment books, on a cash or accrual basis', 'Opening balances, and moving from your old system', 'Defaults for sales, purchases, stock and expenses', 'Fixed asset categories and depreciation methods', 'Custom fields and tags', 'A customer portal', 'Number series, templates and messages'] }
  ];
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches, narrow = matchMedia('(max-width:759px)'), sheet = matchMedia('(max-width:999px)');
  const r = (a, b) => `<p class="bk-r"><span>${a}</span><b>${b}</b></p>`, chip = (t, c) => `<em class="bk-chip ${c}">${t}</em>`;
  const V = {
  home: `<b class="bk-big">₹<span data-n="612480">6,12,480</span></b><small>in the bank today</small><svg class="bk-curve" viewBox="0 0 260 70" preserveAspectRatio="none"><path pathLength="1" d="M4 52C40 20 70 46 104 30S160 4 176 14S200 62 218 54S244 34 256 30"/></svg>`,
  action: `${r('Payment run', chip('Ready','g'))}${r('Supplier bill', chip('Check','o'))}${r('Bank line', chip('Ready','g'))}${r('New supplier', chip('Low','u'))}`,
  sales: `<b class="bk-big">₹<span data-n="2171200">21,71,200</span></b><small>INV-3081 · Aarav Electronics</small><div class="bk-steps3"><i>Quote</i><i>Order</i><i>Invoice</i><i>Paid</i></div>`,
  buy: `<div class="bk-scan"><i></i><i></i><i></i><u></u></div>${r('Order PO-7710', chip('Matches','g'))}${r('Receipt GRN-2291', chip('Matches','g'))}`,
  proj: `<div class="bk-bars">${[72,88,60,94,48].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div>${r('This week','<span data-n="38">38</span> hours')}`,
  bank: `<div class="bk-gauge"><i class="bk-arc"></i><i class="bk-arc on"></i><b data-n="212">212</b><small>of 218 lines matched</small></div>${r('Left for you','6 lines')}`,
  contacts: `${r('Aarav Electronics', chip('Agrees','g'))}${r('Mehta Castings', chip('MSME','b'))}`,
  items: `${r('HSN 7325','GST 18%')}${r('Rate','₹1,450')}`,
  ledger: `<table><tr><th>Account</th><th>Debit</th><th>Credit</th></tr><tr><td>Purchases</td><td>4,08,000</td><td></td></tr><tr><td>Input GST</td><td>73,440</td><td></td></tr><tr><td>Mehta Castings</td><td></td><td>4,81,440</td></tr></table>`,
  gst: `${chip('Draft Ready','p')}${r('Tax on sales','₹3,31,200')}${r('Input credit','−₹2,18,640')}<p class="bk-r bk-tot"><span>To pay</span><b>₹<span data-n="112560">1,12,560</span></b></p>`,
  tds: `${r('Deducted','₹48,200')}${r('Challan', chip('Paid','g'))}`,
  reports: `<div class="bk-bars two">${[48,60,55,74,82].map((h, i) => `<i style="--h:${h}%;--i:${i}"></i>`).join('')}</div>${r('Profit, November','₹6,24,000')}`,
  docs: `<div class="bk-scan"><i></i><i></i><i></i><u></u></div>${chip('Read as a bill','g')}`,
  admin: `<ul class="bk-men"><li>Checked by Asha</li><li class="on">Approved by Ravi</li></ul><span class="bk-sw"><i></i>Delegated</span>`,
  settings: `<div class="bk-chips">${['GSTINs','Branches','Templates','Currencies'].map((x, i) => chip(x, 'bgou'[i])).join('')}</div>`
  };
  const SIZES = { bank: [300, 270], ledger: [300, 220], contacts: [300, 170], action: [220, 250], docs: [220, 230], settings: [220, 180], gst: [300, 240], home: [300, 240], tds: [300, 180], reports: [220, 250], proj: [220, 240], items: [220, 170], sales: [300, 220], buy: [300, 240], admin: [300, 200] };
  const BOOKS_WIDE = [['bank', 'ledger', 'contacts'], ['action', 'docs', 'settings'], ['gst', 'home', 'tds'], ['reports', 'proj', 'items'], ['sales', 'buy', 'admin']];
  const BOOKS_TALL = [['bank', 'gst', 'home', 'ledger', 'contacts', 'tds', 'settings', 'admin'], ['sales', 'action', 'buy', 'docs', 'reports', 'proj', 'items']];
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
