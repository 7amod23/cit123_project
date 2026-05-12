(function () {
  'use strict';

  // ---------- Constants ----------
  const STORAGE_KEY = 'splitwise.v1';
  const SCHEMA_VERSION = 1;
  const COLORS = ['#c8385f', '#1c8a5c', '#1e6fae', '#a36cf3', '#f57c39', '#1cc29f', '#d8a64c'];
  const CURRENCIES = ['GBP', 'USD', 'EUR', 'SAR', 'AED', 'JPY', 'INR', 'CAD', 'AUD', 'TRY'];
  const CATEGORIES = [
    { id: 'general',   label: 'General',    icon: 'receipt',  bg: '#f4f4f4' },
    { id: 'food',      label: 'Food',       icon: 'food',     bg: '#f4f4f4' },
    { id: 'groceries', label: 'Groceries',  icon: 'cart',     bg: '#d8edd9' },
    { id: 'transport', label: 'Transport',  icon: 'car',      bg: '#e3eaf7' },
    { id: 'lodging',   label: 'Lodging',    icon: 'bed',      bg: '#fde6cf' },
    { id: 'fun',       label: 'Fun',        icon: 'ticket',   bg: '#f1dbf7' },
    { id: 'shopping',  label: 'Shopping',   icon: 'bag',      bg: '#f7d8d8' }
  ];

  // ---------- Inline SVG icons ----------
  const ICONS = {
    receipt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 3v18l2-1.5L9 21l2-1.5L13 21l2-1.5L17 21l2-1.5V3l-2 1.5L15 3l-2 1.5L11 3 9 4.5 7 3 5 4.5Z"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
    cart:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.6L21 7H6"/><circle cx="9" cy="20" r="1.5" fill="currentColor"/><circle cx="17" cy="20" r="1.5" fill="currentColor"/></svg>',
    food:    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 3v8a3 3 0 0 0 3 3v7M7 3v8M10 3v8M16 3c-1.6 0-3 2-3 5s1.4 5 3 5v8"/></svg>',
    car:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M4 14l2-6h12l2 6v5h-2v-2H6v2H4v-5Z"/><circle cx="7.5" cy="15.5" r="1" fill="currentColor"/><circle cx="16.5" cy="15.5" r="1" fill="currentColor"/></svg>',
    bed:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 18v-8h18v8M3 14h18M7 10V8a2 2 0 0 1 2-2h2v4"/></svg>',
    ticket:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4Z"/><path d="M14 7v10"/></svg>',
    bag:     '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M5 8h14l-1 12H6Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
    plane:   '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 3 12 4l-2 6 5-1 1.5-1.5 1.4 1.4-1.4 1.4 2 7-1 1-3.5-5.5-3.5 1 .5 3-1 1-1.5-2.5-2.5-1.5 1-1 3 .5 1-3.5L4.6 7.1l1.4-1.4L7.5 7l3-1Z"/></svg>',
    search:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M10.5 3a7.5 7.5 0 1 1-4.74 13.34l-3.7 3.7-1.42-1.41 3.7-3.7A7.5 7.5 0 0 1 10.5 3Zm0 2a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11Z"/></svg>',
    cog:     '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8Zm9 4c0 .6 0 1.2-.1 1.8l2.1 1.6-2 3.4-2.4-1a8 8 0 0 1-3.1 1.8L15 22h-4l-.5-2.4a8 8 0 0 1-3.1-1.8l-2.4 1-2-3.4 2.1-1.6c-.1-.6-.1-1.2-.1-1.8s0-1.2.1-1.8L3 8.6l2-3.4 2.4 1A8 8 0 0 1 10.5 4.4L11 2h2l.5 2.4a8 8 0 0 1 3.1 1.8l2.4-1 2 3.4-2.1 1.6c.1.6.1 1.2.1 1.8Z"/></svg>',
    back:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 4l-8 8 8 8 1.4-1.4L9.8 12l6.6-6.6Z"/></svg>',
    calendar:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 2v2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3V2h-2v2H9V2Zm-3 8h16v10H4Z"/></svg>',
    people:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.33 0-8 1.67-8 5v2h16v-2c0-3.33-4.67-5-8-5Zm9.5-2a3.5 3.5 0 1 0-3.5-3.5 3.5 3.5 0 0 0 3.5 3.5Zm.5 2c-.41 0-.85.04-1.31.1A6.21 6.21 0 0 1 20 18v2h4v-2c0-2.97-4.03-5-5-5Z"/></svg>',
    plus:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11 4h2v7h7v2h-7v7h-2v-7H4v-2h7Z"/></svg>',
    addPerson:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M15 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm-6 0a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-3.33 0-8 1.67-8 5v2h12v-2c0-1.6 1-2.9 2.4-3.8C13.2 14.4 11.2 14 9 14Zm12 4v-3h-2v3h-3v2h3v3h2v-3h3v-2Z"/></svg>',
    trash:   '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M9 3v1H4v2h16V4h-5V3Zm-3 5v13h12V8Zm3 2h2v9H9Zm4 0h2v9h-2Z"/></svg>',
    pencil:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m14.06 4.94 4 4L8.5 18.5l-4.6.6.6-4.6Zm5.66-1.41 1.41 1.41a2 2 0 0 1 0 2.83L19.94 9 15 4.06l1.59-1.59a2 2 0 0 1 2.83 0Z"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m9 6 6 6-6 6-1.4-1.4L13.2 12 7.6 7.4Z"/></svg>',
    bell:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 22a2 2 0 0 0 2-2h-4a2 2 0 0 0 2 2Zm6-6v-5a6 6 0 1 0-12 0v5l-2 2v1h16v-1Z"/></svg>',
    send:    '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m3 21 19-9L3 3v7l13 2-13 2Z"/></svg>',
    filter:  '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5 7h14M7 12h10M10 17h4"/><path d="M7 7a2 2 0 0 1 4 0 2 2 0 0 1-4 0Zm6 5a2 2 0 0 1 4 0 2 2 0 0 1-4 0Zm-3 5a2 2 0 0 1 4 0 2 2 0 0 1-4 0Z" fill="currentColor"/></svg>'
  };
  const svgIcon = (name) => ICONS[name] || ICONS.receipt;

  // ---------- Storage ----------
  function emptyState() {
    return {
      schemaVersion: SCHEMA_VERSION,
      settings: { currency: 'GBP', locale: 'en-GB', youName: 'You' },
      groups: [],
      expenses: [],
      settlements: []
    };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return emptyState();
      const s = JSON.parse(raw);
      if (!s || s.schemaVersion !== SCHEMA_VERSION) return emptyState();
      s.settings = Object.assign(emptyState().settings, s.settings || {});
      s.groups = s.groups || [];
      s.expenses = s.expenses || [];
      s.settlements = s.settlements || [];
      return s;
    } catch (_) { return emptyState(); }
  }
  function save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { console.warn('save failed', e); toast('Could not save — storage full?'); }
  }

  let state = load();

  // ---------- Utilities ----------
  function uid(prefix) {
    const r = (crypto.randomUUID ? crypto.randomUUID() : String(Math.random()).slice(2));
    return prefix + '_' + r.replace(/-/g, '').slice(0, 10);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  }
  const RTL_RE = /[֐-׿؀-ۿ܀-ݏݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;
  function isRTL(s) { return RTL_RE.test(String(s || '')); }
  function nameSpan(s) {
    if (!s) return '';
    return isRTL(s)
      ? '<span lang="ar" dir="rtl">' + esc(s) + '</span>'
      : esc(s);
  }

  function fmtMoney(minor, ccy) {
    const c = ccy || state.settings.currency;
    const v = (minor || 0) / 100;
    try {
      return new Intl.NumberFormat(state.settings.locale, { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol' }).format(v);
    } catch (_) {
      return c + ' ' + v.toFixed(2);
    }
  }
  function fmtMoneyAbs(minor, ccy) { return fmtMoney(Math.abs(minor || 0), ccy); }

  function parseAmountToMinor(str) {
    if (str == null) return 0;
    const cleaned = String(str).replace(/[^\d.,-]/g, '').replace(',', '.');
    const v = parseFloat(cleaned);
    if (!isFinite(v)) return 0;
    return Math.round(v * 100);
  }

  function todayISO() { return new Date().toISOString().slice(0, 10); }
  function parseISODate(iso) {
    if (!iso) return new Date();
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, (m || 1) - 1, d || 1);
  }
  function fmtDateShort(iso) {
    const d = parseISODate(iso);
    return d.toLocaleDateString(state.settings.locale, { month: 'short', day: 'numeric' });
  }
  function fmtMonthYear(iso) {
    const d = parseISODate(iso);
    return d.toLocaleDateString(state.settings.locale, { month: 'long', year: 'numeric' });
  }
  function fmtMonthShort(iso) {
    const d = parseISODate(iso);
    return d.toLocaleDateString(state.settings.locale, { month: 'short' });
  }
  function fmtDateLong(iso) {
    const d = parseISODate(iso);
    return d.toLocaleDateString(state.settings.locale, { day: 'numeric', month: 'long', year: 'numeric' });
  }
  function fmtDateRange(a, b) {
    if (!a && !b) return '';
    if (a && !b) return fmtDateShort(a);
    if (!a && b) return fmtDateShort(b);
    const da = parseISODate(a), db = parseISODate(b);
    if (da.getMonth() === db.getMonth() && da.getFullYear() === db.getFullYear())
      return da.getDate() + '–' + db.getDate() + ' ' + da.toLocaleDateString(state.settings.locale, { month: 'short' });
    return fmtDateShort(a) + ' – ' + fmtDateShort(b);
  }

  // ---------- Domain helpers ----------
  function getGroup(id) { return state.groups.find((g) => g.id === id) || null; }
  function getExpense(id) { return state.expenses.find((e) => e.id === id) || null; }
  function memberOf(group, id) { return (group.members || []).find((m) => m.id === id) || null; }
  function memberLabel(group, id) {
    const m = memberOf(group, id);
    if (!m) return '?';
    return m.isYou ? state.settings.youName : m.name;
  }

  // Equal split with deterministic rounding: payer absorbs remainder.
  function splitEqualMinor(totalMinor, participantIds, payerId) {
    const ids = participantIds.slice();
    if (payerId && ids.includes(payerId)) {
      ids.sort((a, b) => (a === payerId ? -1 : b === payerId ? 1 : 0));
    }
    const n = ids.length;
    if (n === 0) return [];
    const base = Math.floor(totalMinor / n);
    const remainder = totalMinor - base * n;
    return ids.map((id, i) => ({ id, shareMinor: base + (i < remainder ? 1 : 0) }));
  }

  // Per-expense net contribution per member: payer +total, each participant -share
  function expenseLedger(exp) {
    const out = new Map();
    const shares = splitEqualMinor(exp.amountMinor, exp.splitBetween, exp.paidById);
    out.set(exp.paidById, (out.get(exp.paidById) || 0) + exp.amountMinor);
    for (const s of shares) {
      out.set(s.id, (out.get(s.id) || 0) - s.shareMinor);
    }
    return out;
  }

  // Net balance per member in a group: positive = others owe them; negative = they owe.
  function groupBalances(groupId) {
    const bal = new Map();
    const g = getGroup(groupId);
    if (!g) return bal;
    for (const m of g.members) bal.set(m.id, 0);
    for (const e of state.expenses) {
      if (e.groupId !== groupId) continue;
      const led = expenseLedger(e);
      for (const [id, v] of led) bal.set(id, (bal.get(id) || 0) + v);
    }
    for (const s of state.settlements) {
      if (s.groupId !== groupId) continue;
      bal.set(s.fromId, (bal.get(s.fromId) || 0) + s.amountMinor);
      bal.set(s.toId, (bal.get(s.toId) || 0) - s.amountMinor);
    }
    return bal;
  }

  // Greedy debt simplification
  function simplifyDebts(balancesMap) {
    const creditors = [], debtors = [];
    for (const [id, v] of balancesMap) {
      if (v > 0) creditors.push({ id, v });
      else if (v < 0) debtors.push({ id, v: -v });
    }
    creditors.sort((a, b) => b.v - a.v);
    debtors.sort((a, b) => b.v - a.v);
    const out = [];
    let i = 0, j = 0;
    while (i < creditors.length && j < debtors.length) {
      const c = creditors[i], d = debtors[j];
      const amt = Math.min(c.v, d.v);
      out.push({ fromId: d.id, toId: c.id, amountMinor: amt });
      c.v -= amt; d.v -= amt;
      if (c.v <= 0) i++;
      if (d.v <= 0) j++;
    }
    return out;
  }

  function overallNetForYou() {
    let net = 0;
    for (const g of state.groups) {
      const b = groupBalances(g.id);
      const me = (g.members.find((m) => m.isYou) || {}).id;
      if (me) net += (b.get(me) || 0);
    }
    return net;
  }

  function groupExpensesByMonth(expenses) {
    const map = new Map();
    for (const e of expenses) {
      const key = (e.date || '').slice(0, 7) || 'unknown';
      if (!map.has(key)) map.set(key, []);
      map.get(key).push(e);
    }
    const sections = [];
    for (const [key, items] of map) {
      items.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
      sections.push({ key, label: fmtMonthYear((items[0] || {}).date || (key + '-01')), items });
    }
    sections.sort((a, b) => b.key.localeCompare(a.key));
    return sections;
  }

  function monthlyTotals(groupId, monthsBack) {
    monthsBack = monthsBack || 3;
    const now = new Date();
    const buckets = [];
    for (let k = monthsBack - 1; k >= 0; k--) {
      const d = new Date(now.getFullYear(), now.getMonth() - k, 1);
      const key = d.toISOString().slice(0, 7);
      buckets.push({ key, label: fmtMonthShort(key + '-01'), totalMinor: 0 });
    }
    for (const e of state.expenses) {
      if (e.groupId !== groupId) continue;
      const key = (e.date || '').slice(0, 7);
      const b = buckets.find((x) => x.key === key);
      if (b) b.totalMinor += e.amountMinor;
    }
    return buckets;
  }

  function categoryById(id) { return CATEGORIES.find((c) => c.id === id) || CATEGORIES[0]; }
  function categoryIconHTML(catId) {
    const c = categoryById(catId);
    return '<div class="icon-tile' + (c.icon === 'cart' ? ' cart' : '') + '" style="background:' + c.bg + '">' + svgIcon(c.icon) + '</div>';
  }

  // ---------- Router ----------
  function parseHash() {
    const h = (location.hash || '#/').replace(/^#/, '');
    const [pathPart, queryPart] = h.split('?');
    const parts = pathPart.split('/').filter(Boolean);
    const query = {};
    if (queryPart) for (const kv of queryPart.split('&')) {
      const [k, v] = kv.split('=');
      query[decodeURIComponent(k)] = decodeURIComponent(v || '');
    }
    return { parts, query };
  }

  function navigate(hash) { location.hash = hash; }

  function route() {
    const { parts, query } = parseHash();
    const app = document.getElementById('app');
    let activeNav = 'groups';
    if (parts[0] === 'activity') activeNav = 'activity';
    else if (parts[0] === 'account') activeNav = 'account';
    document.querySelectorAll('.bottom-nav .nav-item').forEach((el) => {
      el.classList.toggle('active', el.dataset.nav === activeNav);
    });
    document.getElementById('bottom-nav').style.display =
      (parts.includes('new') || parts.includes('edit') || parts.includes('settle')) ? 'none' : '';

    if (!parts.length || parts[0] === 'groups') return renderGroupsOverview(app);
    if (parts[0] === 'group' && parts[1] === 'new') return renderGroupForm(app, null);
    if (parts[0] === 'group' && parts[2] === 'edit') return renderGroupForm(app, parts[1]);
    if (parts[0] === 'group' && parts[2] === 'new') return renderExpenseForm(app, parts[1], null);
    if (parts[0] === 'group' && parts[2] === 'settle') return renderSettleUp(app, parts[1]);
    if (parts[0] === 'group') return renderGroupDetail(app, parts[1], query.tab || 'expenses');
    if (parts[0] === 'expense' && parts[2] === 'edit') {
      const e = getExpense(parts[1]); return renderExpenseForm(app, e && e.groupId, parts[1]);
    }
    if (parts[0] === 'expense') return renderExpenseDetail(app, parts[1]);
    if (parts[0] === 'activity') return renderActivity(app);
    if (parts[0] === 'account') return renderAccount(app);
    return renderGroupsOverview(app);
  }

  // ---------- Renderers ----------
  function renderGroupsOverview(app) {
    const overall = overallNetForYou();
    const verb = overall >= 0 ? 'Overall, you are owed' : 'Overall, you owe';
    const overallHTML =
      '<div class="overview-head">' +
        '<button class="search-btn" aria-label="Search">' + svgIcon('search') + '</button>' +
        '<a href="#/group/new" class="create-link">Create group</a>' +
      '</div>' +
      '<div class="overall-banner">' +
        '<h2>' + esc(verb) + ' <span class="' + (overall >= 0 ? 'amount-green' : 'amount-red') + '">' + fmtMoneyAbs(overall) + '</span></h2>' +
        '<button class="filter-btn" aria-label="Filter">' + svgIcon('filter') + '</button>' +
      '</div>';

    let groupsHTML = '';
    if (!state.groups.length) {
      groupsHTML = '<div class="empty"><h2>No trips yet</h2><div>Tap “Start a new group” to create your first trip.</div></div>';
    } else {
      for (const g of state.groups) {
        const bal = groupBalances(g.id);
        const meId = (g.members.find((m) => m.isYou) || {}).id;
        const youNet = meId ? (bal.get(meId) || 0) : 0;
        const lbl = youNet >= 0 ? 'you are owed' : 'you owe';
        const cls = youNet >= 0 ? 'amount-green' : 'amount-red';
        const simplified = simplifyDebts(bal);
        let lines = '';
        if (youNet !== 0) {
          if (youNet > 0) {
            for (const d of simplified) {
              if (d.toId === meId) {
                lines += '<div>' + nameSpan(memberLabel(g, d.fromId)) + ' owes you <span class="amount-green">' + fmtMoney(d.amountMinor) + '</span></div>';
              }
            }
          } else {
            for (const d of simplified) {
              if (d.fromId === meId) {
                lines += '<div>You owe ' + nameSpan(memberLabel(g, d.toId)) + ' <span class="amount-red">' + fmtMoney(d.amountMinor) + '</span></div>';
              }
            }
          }
        } else if (state.expenses.some((e) => e.groupId === g.id)) {
          lines = '<div class="muted">settled up</div>';
        } else {
          lines = '<div class="muted">no expenses</div>';
        }
        const iconHTML = g.emoji
          ? '<div class="group-icon" style="background:' + (g.color || '#c8385f') + '">' + esc(g.emoji) + '</div>'
          : '<div class="group-icon" style="background:' + (g.color || '#c8385f') + '">' + svgIcon('plane') + '</div>';
        groupsHTML +=
          '<a class="group-card" href="#/group/' + g.id + '">' +
            iconHTML +
            '<div>' +
              '<div class="gname">' + nameSpan(g.name) + '</div>' +
              '<div class="lines">' + lines + '</div>' +
            '</div>' +
            '<div class="right-amt">' +
              (youNet === 0 ? '<div class="lbl muted">settled</div>' :
                '<div class="lbl ' + (youNet >= 0 ? '' : 'neg') + '" style="color:' + (youNet >= 0 ? 'var(--accent)' : 'var(--danger)') + '">' + lbl + '</div>' +
                '<div class="val ' + cls + '">' + fmtMoneyAbs(youNet) + '</div>') +
            '</div>' +
          '</a>' +
          '<div class="divider"></div>';
      }
    }

    const startBtn =
      '<button class="start-group-btn" data-action="new-group">' + svgIcon('addPerson') +
      ' Start a new group</button>';

    const fab =
      '<a href="#/group/new" class="fab" aria-label="New group">' + svgIcon('plus') +
      '<span class="fab-label">Add group</span></a>';

    app.innerHTML = overallHTML + groupsHTML + startBtn + '<div class="spacer"></div>' + fab;
  }

  function renderGroupDetail(app, groupId, tab) {
    const g = getGroup(groupId);
    if (!g) { navigate('#/groups'); return; }

    const bal = groupBalances(g.id);
    const meId = (g.members.find((m) => m.isYou) || {}).id;
    const youNet = meId ? (bal.get(meId) || 0) : 0;
    const simplified = simplifyDebts(bal);

    const headerStyle = 'background:' + (g.color || '#c8385f') + ';';
    const datePill = (g.startDate || g.endDate)
      ? '<span class="pill">' + svgIcon('calendar') + esc(fmtDateRange(g.startDate, g.endDate)) + '</span>' : '';
    const peoplePill = '<span class="pill">' + svgIcon('people') + ' ' + g.members.length + ' people</span>';

    const headerHTML =
      '<div class="header colored tall" style="' + headerStyle + '">' +
        '<div class="header-row">' +
          '<a href="#/groups" class="icon-btn" aria-label="Back">' + svgIcon('back') + '</a>' +
          '<button class="icon-btn" data-action="open-group-edit" data-id="' + g.id + '" aria-label="Settings">' + svgIcon('cog') + '</button>' +
        '</div>' +
        '<div class="header-title">' + nameSpan(g.name) + '</div>' +
        '<div class="pill-row">' + datePill + peoplePill + '</div>' +
      '</div>';

    // Summary
    let summary;
    if (state.expenses.filter((e) => e.groupId === g.id).length === 0) {
      summary = '<div class="summary"><h2 class="muted">No expenses yet</h2><div class="muted">Tap “Add expense” to record your first one.</div></div>';
    } else if (youNet === 0) {
      summary = '<div class="summary"><h2>You are settled up</h2></div>';
    } else {
      const verbBig = youNet >= 0 ? 'You are owed' : 'You owe';
      const cls = youNet >= 0 ? 'amount-green' : 'amount-red';
      let lines = '';
      if (youNet > 0) {
        for (const d of simplified) if (d.toId === meId)
          lines += '<div>' + nameSpan(memberLabel(g, d.fromId)) + ' owes you <span class="amount-green">' + fmtMoney(d.amountMinor) + '</span></div>';
      } else {
        for (const d of simplified) if (d.fromId === meId)
          lines += '<div>You owe ' + nameSpan(memberLabel(g, d.toId)) + ' <span class="amount-red">' + fmtMoney(d.amountMinor) + '</span></div>';
      }
      summary =
        '<div class="summary">' +
          '<h2>' + verbBig + ' <span class="' + cls + '">' + fmtMoneyAbs(youNet) + '</span> overall</h2>' +
          '<div class="breakdown">' + lines + '</div>' +
        '</div>';
    }

    // Tabs
    const tabsHTML =
      '<div class="tabs">' +
        '<button class="tab primary" data-action="settle" data-id="' + g.id + '">Settle up</button>' +
        '<button class="tab pro" data-action="go-tab" data-tab="charts" data-id="' + g.id + '">Charts</button>' +
        '<button class="tab" data-action="go-tab" data-tab="balances" data-id="' + g.id + '">Balances</button>' +
        '<button class="tab" data-action="go-tab" data-tab="totals" data-id="' + g.id + '">Totals</button>' +
      '</div>';

    let body = '';
    if (tab === 'balances') body = renderBalancesTab(g, bal);
    else if (tab === 'totals') body = renderTotalsTab(g);
    else if (tab === 'charts') body = renderChartsTab(g);
    else body = renderExpensesList(g);

    const fab =
      '<a href="#/group/' + g.id + '/new" class="fab" aria-label="Add expense">' + svgIcon('receipt') +
      '<span class="fab-label">Add expense</span></a>';

    app.innerHTML = headerHTML + summary + tabsHTML + body + '<div class="spacer"></div>' + fab;
  }

  function renderExpensesList(g) {
    const expenses = state.expenses.filter((e) => e.groupId === g.id);
    if (!expenses.length) {
      return '<div class="empty"><div>No expenses in this group yet.</div></div>';
    }
    const sections = groupExpensesByMonth(expenses);
    let html = '';
    for (const sec of sections) {
      html += '<div class="month-label">' + esc(sec.label) + '</div>';
      for (const e of sec.items) {
        const shares = splitEqualMinor(e.amountMinor, e.splitBetween, e.paidById);
        const meId = (g.members.find((m) => m.isYou) || {}).id;
        const mShare = (shares.find((s) => s.id === meId) || { shareMinor: 0 }).shareMinor;
        const youPaid = e.paidById === meId;
        let rightLabel, rightVal, neg = false;
        if (youPaid && e.splitBetween.includes(meId)) {
          rightLabel = 'you lent';
          rightVal = e.amountMinor - mShare;
        } else if (youPaid) {
          rightLabel = 'you lent';
          rightVal = e.amountMinor;
        } else if (e.splitBetween.includes(meId)) {
          rightLabel = 'you borrowed';
          rightVal = mShare;
          neg = true;
        } else {
          rightLabel = 'not involved';
          rightVal = 0;
        }
        const d = parseISODate(e.date);
        html +=
          '<a class="expense-row" href="#/expense/' + e.id + '">' +
            '<div class="date"><div class="m">' + d.toLocaleDateString(state.settings.locale, { month: 'short' }) + '</div><div class="d">' + d.getDate() + '</div></div>' +
            categoryIconHTML(e.category) +
            '<div class="body"><div class="title">' + nameSpan(e.title) + '</div><div class="sub">' +
              (e.paidById === meId ? 'You' : nameSpan(memberLabel(g, e.paidById))) + ' paid ' + fmtMoney(e.amountMinor, e.currency) +
            '</div></div>' +
            '<div class="right">' +
              (rightVal === 0
                ? '<div class="label muted">' + rightLabel + '</div>'
                : '<div class="label' + (neg ? ' neg' : '') + '">' + rightLabel + '</div>' +
                  '<div class="value' + (neg ? ' neg' : '') + '">' + fmtMoneyAbs(rightVal, e.currency) + '</div>') +
            '</div>' +
          '</a>';
      }
    }
    return html;
  }

  function renderBalancesTab(g, bal) {
    let html = '<div style="padding:8px 0 0;">';
    for (const m of g.members) {
      const v = bal.get(m.id) || 0;
      const lbl = m.isYou ? state.settings.youName : m.name;
      const cls = v > 0 ? 'amount-green' : v < 0 ? 'amount-red' : 'muted';
      const txt = v > 0 ? 'gets back ' + fmtMoney(v) : v < 0 ? 'owes ' + fmtMoney(-v) : 'settled up';
      html +=
        '<div class="expense-row" style="grid-template-columns:56px 1fr auto">' +
          '<div class="icon-tile" style="background:' + (g.color || '#c8385f') + '"><span style="color:#fff;font-weight:700">' + esc((lbl || '?').slice(0, 1).toUpperCase()) + '</span></div>' +
          '<div class="body"><div class="title">' + nameSpan(lbl) + '</div><div class="sub muted">' + txt + '</div></div>' +
          '<div class="right"><div class="value ' + cls + '">' + (v === 0 ? '' : fmtMoneyAbs(v)) + '</div></div>' +
        '</div>';
    }
    html += '</div>';
    return html;
  }

  function renderTotalsTab(g) {
    const expenses = state.expenses.filter((e) => e.groupId === g.id);
    const total = expenses.reduce((a, e) => a + e.amountMinor, 0);
    const paid = new Map();
    const owed = new Map();
    for (const m of g.members) { paid.set(m.id, 0); owed.set(m.id, 0); }
    for (const e of expenses) {
      paid.set(e.paidById, (paid.get(e.paidById) || 0) + e.amountMinor);
      for (const s of splitEqualMinor(e.amountMinor, e.splitBetween, e.paidById)) {
        owed.set(s.id, (owed.get(s.id) || 0) + s.shareMinor);
      }
    }
    let rows = '<div class="account-card"><div class="row"><div class="lbl">Total group spending</div><div class="val amount-green">' + fmtMoney(total) + '</div></div></div>';
    rows += '<div class="section-title" style="padding:0 16px">Per person</div><div class="account-card">';
    for (const m of g.members) {
      const lbl = m.isYou ? state.settings.youName : m.name;
      rows += '<div class="row"><div class="lbl">' + nameSpan(lbl) + '</div><div class="val">paid ' + fmtMoney(paid.get(m.id) || 0) + ' · share ' + fmtMoney(owed.get(m.id) || 0) + '</div></div>';
    }
    rows += '</div>';
    return rows;
  }

  function renderChartsTab(g) {
    const months = monthlyTotals(g.id, 6);
    const max = Math.max(1, ...months.map((m) => m.totalMinor));
    let bars = '';
    for (const m of months) {
      const pct = (m.totalMinor / max) * 100;
      bars +=
        '<div class="bar-row">' +
          '<div>' + esc(m.label) + '</div>' +
          '<div class="bar' + (m.totalMinor ? '' : ' dim') + '" style="width:' + Math.max(2, pct) + '%"></div>' +
          '<div>' + fmtMoney(m.totalMinor) + '</div>' +
        '</div>';
    }
    return '<div class="chart-block"><h3>Spending by month</h3><div class="bars">' + bars + '</div></div>';
  }

  function renderGroupForm(app, groupId) {
    const isNew = !groupId;
    const g = isNew ? {
      id: uid('g'),
      name: '',
      emoji: '',
      color: COLORS[0],
      startDate: '',
      endDate: '',
      members: [{ id: 'm_you', name: state.settings.youName, isYou: true }],
      createdAt: Date.now()
    } : Object.assign({}, getGroup(groupId));
    if (!g) { navigate('#/groups'); return; }

    const colorSwatches = COLORS.map((c) =>
      '<label><input type="radio" name="color" value="' + c + '"' + (c === g.color ? ' checked' : '') + '><span class="sw" style="background:' + c + '"></span></label>'
    ).join('');

    const memberRows = g.members.map((m, i) =>
      '<div class="member-row" data-member-row="' + i + '">' +
        (m.isYou
          ? '<span class="you-badge">YOU</span><input data-member-name="' + i + '" value="' + esc(m.name || state.settings.youName) + '" placeholder="Your name">'
          : '<input data-member-name="' + i + '" value="' + esc(m.name) + '" placeholder="Member name" inputmode="text">' +
            '<button class="del" data-action="remove-member" data-i="' + i + '" aria-label="Remove">' + svgIcon('trash') + '</button>') +
      '</div>'
    ).join('');

    app.innerHTML =
      '<div class="form-page">' +
        '<div class="page-head">' +
          '<button class="cancel" data-action="back">Cancel</button>' +
          '<h1>' + (isNew ? 'New group' : 'Edit group') + '</h1>' +
          '<button class="save" data-action="save-group">Save</button>' +
        '</div>' +
        '<div class="body">' +
          '<div class="field"><label>Trip name</label><input id="g-name" value="' + esc(g.name) + '" placeholder="e.g. UK May trip" autofocus></div>' +
          '<div class="field"><label>Emoji (optional)</label><input id="g-emoji" value="' + esc(g.emoji) + '" placeholder="🇬🇧 ✈️ 🏖️" maxlength="4"></div>' +
          '<div class="field"><label>Header colour</label><div class="color-swatches">' + colorSwatches + '</div></div>' +
          '<div class="row-2">' +
            '<div class="field"><label>Start date</label><input type="date" id="g-start" value="' + esc(g.startDate || '') + '"></div>' +
            '<div class="field"><label>End date</label><input type="date" id="g-end" value="' + esc(g.endDate || '') + '"></div>' +
          '</div>' +
          '<div class="field"><label>People</label>' +
            '<div id="member-list">' + memberRows + '</div>' +
            '<button class="add-member-btn" data-action="add-member">' + svgIcon('addPerson') + ' Add person</button>' +
          '</div>' +
          (isNew ? '' :
            '<div class="field"><button class="del" data-action="delete-group" data-id="' + g.id + '" style="color:var(--danger);padding:14px 0;font-weight:700">Delete group</button></div>') +
        '</div>' +
      '</div>';

    // Stash editing context
    app.dataset.editingGroupId = g.id;
    app.dataset.editingGroupIsNew = isNew ? '1' : '0';
    app.dataset.editingMembers = JSON.stringify(g.members);
  }

  function readGroupForm() {
    const id = document.getElementById('app').dataset.editingGroupId;
    const isNew = document.getElementById('app').dataset.editingGroupIsNew === '1';
    const existing = !isNew ? getGroup(id) : null;
    const members = JSON.parse(document.getElementById('app').dataset.editingMembers);
    const rows = document.querySelectorAll('[data-member-row]');
    rows.forEach((row, i) => {
      const input = row.querySelector('[data-member-name]');
      if (members[i]) members[i].name = input.value.trim() || (members[i].isYou ? state.settings.youName : 'Member');
      if (members[i] && !members[i].isYou) members[i].lang = isRTL(members[i].name) ? 'ar' : undefined;
    });
    const cleaned = members.filter((m) => m.isYou || m.name);
    const colorEl = document.querySelector('input[name="color"]:checked');
    return {
      id,
      name: (document.getElementById('g-name').value || '').trim(),
      emoji: (document.getElementById('g-emoji').value || '').trim(),
      color: colorEl ? colorEl.value : COLORS[0],
      startDate: document.getElementById('g-start').value || '',
      endDate: document.getElementById('g-end').value || '',
      members: cleaned,
      archived: existing ? existing.archived : false,
      createdAt: existing ? existing.createdAt : Date.now()
    };
  }

  function renderExpenseForm(app, groupId, expenseId) {
    const g = getGroup(groupId);
    if (!g) { navigate('#/groups'); return; }
    const isNew = !expenseId;
    const existing = isNew ? null : getExpense(expenseId);
    const meId = (g.members.find((m) => m.isYou) || {}).id;
    const e = existing ? Object.assign({}, existing) : {
      id: uid('e'),
      groupId,
      title: '',
      amountMinor: 0,
      currency: state.settings.currency,
      paidById: meId,
      splitBetween: g.members.map((m) => m.id),
      category: 'general',
      date: todayISO(),
      notes: '',
      createdAt: Date.now()
    };

    const paidOptions = g.members.map((m) =>
      '<option value="' + m.id + '"' + (m.id === e.paidById ? ' selected' : '') + '>' +
        (m.isYou ? state.settings.youName : esc(m.name)) +
      '</option>'
    ).join('');

    const splitRows = g.members.map((m) =>
      '<label>' +
        '<input type="checkbox" data-split-id="' + m.id + '"' + (e.splitBetween.includes(m.id) ? ' checked' : '') + '>' +
        '<span>' + nameSpan(m.isYou ? state.settings.youName : m.name) + '</span>' +
      '</label>'
    ).join('');

    const catPick = CATEGORIES.map((c) =>
      '<label>' +
        '<input type="radio" name="cat" value="' + c.id + '"' + (c.id === e.category ? ' checked' : '') + '>' +
        '<span class="cat-label">' + svgIcon(c.icon) + ' ' + esc(c.label) + '</span>' +
      '</label>'
    ).join('');

    const amountValue = e.amountMinor ? (e.amountMinor / 100).toFixed(2) : '';
    app.innerHTML =
      '<div class="form-page">' +
        '<div class="page-head">' +
          '<button class="cancel" data-action="back">Cancel</button>' +
          '<h1>' + (isNew ? 'New expense' : 'Edit expense') + '</h1>' +
          '<button class="save" data-action="save-expense">Save</button>' +
        '</div>' +
        '<div class="body">' +
          '<div class="field"><label>Description</label><input id="e-title" value="' + esc(e.title) + '" placeholder="What was it for?" autofocus></div>' +
          '<div class="row-2">' +
            '<div class="field"><label>Amount</label><input id="e-amount" type="text" inputmode="decimal" value="' + amountValue + '" placeholder="0.00"></div>' +
            '<div class="field"><label>Date</label><input id="e-date" type="date" value="' + esc(e.date) + '"></div>' +
          '</div>' +
          '<div class="field"><label>Paid by</label><select id="e-paid">' + paidOptions + '</select></div>' +
          '<div class="field"><label>Split equally between</label><div class="checkbox-list">' + splitRows + '</div></div>' +
          '<div class="field"><label>Category</label><div class="cat-pick">' + catPick + '</div></div>' +
          '<div class="field"><label>Notes</label><textarea id="e-notes" placeholder="Receipt details, items, etc.">' + esc(e.notes) + '</textarea></div>' +
          (isNew ? '' :
            '<div class="field"><button class="del" data-action="delete-expense" data-id="' + e.id + '" style="color:var(--danger);padding:14px 0;font-weight:700">Delete expense</button></div>') +
        '</div>' +
      '</div>';

    app.dataset.editingExpenseId = e.id;
    app.dataset.editingExpenseIsNew = isNew ? '1' : '0';
    app.dataset.editingExpenseGroup = groupId;
    app.dataset.editingExpenseCreatedAt = String(e.createdAt);
  }

  function readExpenseForm() {
    const app = document.getElementById('app');
    const id = app.dataset.editingExpenseId;
    const isNew = app.dataset.editingExpenseIsNew === '1';
    const groupId = app.dataset.editingExpenseGroup;
    const createdAt = Number(app.dataset.editingExpenseCreatedAt) || Date.now();
    const split = Array.from(document.querySelectorAll('[data-split-id]')).filter((el) => el.checked).map((el) => el.dataset.splitId);
    const cat = (document.querySelector('input[name="cat"]:checked') || {}).value || 'general';
    return {
      id,
      groupId,
      title: (document.getElementById('e-title').value || '').trim() || 'Expense',
      amountMinor: parseAmountToMinor(document.getElementById('e-amount').value),
      currency: state.settings.currency,
      paidById: document.getElementById('e-paid').value,
      splitBetween: split,
      category: cat,
      date: document.getElementById('e-date').value || todayISO(),
      notes: document.getElementById('e-notes').value || '',
      createdAt,
      isNew
    };
  }

  function renderExpenseDetail(app, expenseId) {
    const e = getExpense(expenseId);
    if (!e) { navigate('#/groups'); return; }
    const g = getGroup(e.groupId);
    if (!g) { navigate('#/groups'); return; }
    const meId = (g.members.find((m) => m.isYou) || {}).id;
    const shares = splitEqualMinor(e.amountMinor, e.splitBetween, e.paidById);

    let breakdownLines = '';
    const payerLabel = e.paidById === meId ? state.settings.youName : memberLabel(g, e.paidById);

    for (const m of g.members) {
      const share = (shares.find((s) => s.id === m.id) || { shareMinor: 0 }).shareMinor;
      const inSplit = e.splitBetween.includes(m.id);
      if (!inSplit && m.id !== e.paidById) continue;
      const lbl = m.isYou ? state.settings.youName : m.name;
      let txt;
      if (m.id === e.paidById && inSplit) {
        txt = (m.isYou ? 'You owe ' : nameSpan(lbl) + ' owes ') + fmtMoney(share, e.currency);
      } else if (m.id === e.paidById && !inSplit) {
        txt = (m.isYou ? 'You paid' : nameSpan(lbl) + ' paid') + ' (not in split)';
      } else {
        txt = (m.isYou ? 'You owe ' : nameSpan(lbl) + ' owes ') + fmtMoney(share, e.currency);
      }
      breakdownLines +=
        '<div class="line"><span class="dot' + (m.isYou ? ' you' : '') + '">' + esc((lbl || '?').slice(0, 1).toUpperCase()) + '</span><span>' + txt + '</span></div>';
    }

    // Monthly bar chart (3 months back including current)
    const months = monthlyTotals(g.id, 3);
    const max = Math.max(1, ...months.map((m) => m.totalMinor));
    let bars = '';
    for (const m of months) {
      const pct = (m.totalMinor / max) * 100;
      bars +=
        '<div class="bar-row">' +
          '<div>' + esc(m.label) + '</div>' +
          '<div class="bar' + (m.totalMinor ? '' : ' dim') + '" style="width:' + Math.max(2, pct) + '%"></div>' +
          '<div>' + fmtMoney(m.totalMinor) + '</div>' +
        '</div>';
    }

    app.innerHTML =
      '<div class="detail-head">' +
        '<a href="#/group/' + g.id + '" class="icon-btn" aria-label="Back">' + svgIcon('back') + '</a>' +
        '<h1>Details</h1>' +
        '<button class="icon-btn danger" data-action="delete-expense-confirm" data-id="' + e.id + '" aria-label="Delete">' + svgIcon('trash') + '</button>' +
        '<a class="icon-btn" href="#/expense/' + e.id + '/edit" aria-label="Edit">' + svgIcon('pencil') + '</a>' +
      '</div>' +
      '<div class="detail-hero">' +
        categoryIconHTML(e.category) +
        '<div><div class="title">' + nameSpan(e.title) + '</div>' +
          '<div class="amt">' + fmtMoney(e.amountMinor, e.currency) + '</div>' +
          '<div class="added-by">Added by ' + (e.paidById === meId ? 'you' : nameSpan(payerLabel)) + ' on ' + esc(fmtDateLong(e.date)) + '</div>' +
        '</div>' +
        '<div></div>' +
      '</div>' +
      '<div class="breakdown-block">' +
        '<div class="pie"></div>' +
        '<div>' +
          '<div class="who">' + (e.paidById === meId ? 'You' : nameSpan(payerLabel)) + ' paid ' + fmtMoney(e.amountMinor, e.currency) + '</div>' +
          breakdownLines +
        '</div>' +
      '</div>' +
      '<div class="chart-block">' +
        '<h3>Spending trends for ' + nameSpan(g.name) + '</h3>' +
        '<div class="bars">' + bars + '</div>' +
      '</div>' +
      '<div class="notes-block">' +
        '<h3>Notes</h3>' +
        '<div class="notes-text">' + (e.notes ? esc(e.notes) : '<span class="muted">No notes</span>') + '</div>' +
      '</div>' +
      '<div class="spacer"></div>';
  }

  function renderSettleUp(app, groupId) {
    const g = getGroup(groupId);
    if (!g) { navigate('#/groups'); return; }
    const meId = (g.members.find((m) => m.isYou) || {}).id;
    const bal = groupBalances(g.id);
    const simplified = simplifyDebts(bal);

    // Suggestions involving "you"
    const involving = simplified.filter((d) => d.fromId === meId || d.toId === meId);
    const suggHTML = involving.length
      ? involving.map((d) => {
          const fromLbl = d.fromId === meId ? state.settings.youName : memberLabel(g, d.fromId);
          const toLbl = d.toId === meId ? state.settings.youName : memberLabel(g, d.toId);
          return '<button class="account-card" style="display:block;width:calc(100% - 32px);text-align:left;" data-action="settle-suggest" data-from="' + d.fromId + '" data-to="' + d.toId + '" data-amount="' + d.amountMinor + '">' +
            '<div class="row"><div class="lbl">' + nameSpan(fromLbl) + ' → ' + nameSpan(toLbl) + '</div><div class="val amount-green">' + fmtMoney(d.amountMinor) + '</div></div>' +
            '</button>';
        }).join('')
      : '<div class="empty"><div>All settled up here.</div></div>';

    const memberOptions = g.members.map((m) =>
      '<option value="' + m.id + '">' + (m.isYou ? state.settings.youName : esc(m.name)) + '</option>'
    ).join('');

    app.innerHTML =
      '<div class="form-page">' +
        '<div class="page-head">' +
          '<button class="cancel" data-action="back">Cancel</button>' +
          '<h1>Record payment</h1>' +
          '<button class="save" data-action="save-settlement">Save</button>' +
        '</div>' +
        '<div class="body">' +
          '<div class="section-title">Suggestions</div>' + suggHTML +
          '<div class="section-title" style="margin-top:18px">Custom payment</div>' +
          '<div class="row-2">' +
            '<div class="field"><label>From</label><select id="s-from">' + memberOptions + '</select></div>' +
            '<div class="field"><label>To</label><select id="s-to">' + memberOptions + '</select></div>' +
          '</div>' +
          '<div class="row-2">' +
            '<div class="field"><label>Amount</label><input id="s-amount" type="text" inputmode="decimal" placeholder="0.00"></div>' +
            '<div class="field"><label>Date</label><input id="s-date" type="date" value="' + todayISO() + '"></div>' +
          '</div>' +
        '</div>' +
      '</div>';

    app.dataset.settleGroupId = groupId;
  }

  function renderActivity(app) {
    const header =
      '<div class="header" style="background:var(--bg);padding-bottom:8px"><div class="header-row"><div></div><div></div></div><div class="header-title" style="margin:8px 0 4px;font-size:24px">Activity</div></div>';

    const items = [];
    for (const e of state.expenses) {
      const g = getGroup(e.groupId);
      if (!g) continue;
      items.push({ type: 'expense', t: e.createdAt || Date.parse(e.date + 'T00:00:00') || Date.now(), e, g });
    }
    for (const s of state.settlements) {
      const g = getGroup(s.groupId);
      if (!g) continue;
      items.push({ type: 'settlement', t: s.createdAt || Date.parse(s.date + 'T00:00:00') || Date.now(), s, g });
    }
    items.sort((a, b) => b.t - a.t);

    if (!items.length) {
      app.innerHTML = header + '<div class="empty"><h2>No activity yet</h2><div>Add an expense to get started.</div></div>';
      return;
    }

    let rows = '';
    for (const it of items.slice(0, 200)) {
      if (it.type === 'expense') {
        const e = it.e, g = it.g;
        const meId = (g.members.find((m) => m.isYou) || {}).id;
        const shares = splitEqualMinor(e.amountMinor, e.splitBetween, e.paidById);
        const mShare = (shares.find((s) => s.id === meId) || { shareMinor: 0 }).shareMinor;
        const youPaid = e.paidById === meId;
        let sub;
        if (youPaid && e.splitBetween.includes(meId)) sub = 'You lent ' + fmtMoney(e.amountMinor - mShare, e.currency);
        else if (youPaid) sub = 'You paid ' + fmtMoney(e.amountMinor, e.currency);
        else if (e.splitBetween.includes(meId)) sub = nameSpan(memberLabel(g, e.paidById)) + ' paid · your share ' + fmtMoney(mShare, e.currency);
        else sub = nameSpan(memberLabel(g, e.paidById)) + ' paid ' + fmtMoney(e.amountMinor, e.currency);
        rows +=
          '<a class="activity-row" href="#/expense/' + e.id + '">' +
            categoryIconHTML(e.category) +
            '<div class="body"><div class="t">' + nameSpan(e.title) + ' · ' + nameSpan(g.name) + '</div><div class="s">' + sub + ' · ' + esc(fmtDateShort(e.date)) + '</div></div>' +
            '<div>' + svgIcon('chevron') + '</div>' +
          '</a>';
      } else {
        const s = it.s, g = it.g;
        rows +=
          '<a class="activity-row" href="#/group/' + g.id + '">' +
            '<div class="icon-tile">' + svgIcon('send') + '</div>' +
            '<div class="body"><div class="t">' + nameSpan(memberLabel(g, s.fromId)) + ' paid ' + nameSpan(memberLabel(g, s.toId)) + '</div>' +
            '<div class="s">' + fmtMoney(s.amountMinor) + ' · ' + nameSpan(g.name) + ' · ' + esc(fmtDateShort(s.date)) + '</div></div>' +
            '<div>' + svgIcon('chevron') + '</div>' +
          '</a>';
      }
    }
    app.innerHTML = header + rows + '<div class="spacer"></div>';
  }

  function renderAccount(app) {
    const header =
      '<div class="header" style="background:var(--bg);padding-bottom:8px"><div class="header-row"><div></div><div></div></div><div class="header-title" style="margin:8px 0 4px;font-size:24px">Account</div></div>';

    const currencyOptions = CURRENCIES.map((c) =>
      '<option value="' + c + '"' + (c === state.settings.currency ? ' selected' : '') + '>' + c + '</option>'
    ).join('');

    const sizeKB = Math.round((JSON.stringify(state).length || 0) / 1024);

    app.innerHTML = header +
      '<div class="section-title" style="padding:0 16px">Profile</div>' +
      '<div class="account-card">' +
        '<div class="row"><div class="lbl">Your name</div><input id="a-name" value="' + esc(state.settings.youName) + '" style="max-width:60%"></div>' +
        '<div class="row"><div class="lbl">Default currency</div><select id="a-ccy">' + currencyOptions + '</select></div>' +
      '</div>' +
      '<div class="section-title" style="padding:0 16px">Data</div>' +
      '<div class="account-card">' +
        '<div class="row"><div class="lbl">Storage used</div><div class="val">' + sizeKB + ' KB / ~5000 KB</div></div>' +
        '<div class="row"><div class="lbl">Export backup</div><button data-action="export">Download JSON</button></div>' +
        '<div class="row"><div class="lbl">Import backup</div><button data-action="import-pick">Choose file…</button></div>' +
        '<div class="row"><div class="lbl">Clear all data</div><button class="danger" data-action="clear-all">Erase</button></div>' +
      '</div>' +
      '<div class="section-title" style="padding:0 16px">About</div>' +
      '<div class="account-card">' +
        '<div class="row"><div class="lbl">App</div><div class="val">Splitwise clone · PWA</div></div>' +
        '<div class="row"><div class="lbl">Storage</div><div class="val">On-device (offline)</div></div>' +
      '</div>' +
      '<input type="file" id="a-import-file" accept="application/json" hidden>' +
      '<div class="spacer"></div>';
  }

  // ---------- Actions ----------
  function onClick(ev) {
    const t = ev.target.closest('[data-action]');
    if (!t) return;
    const action = t.dataset.action;
    if (action === 'back') { ev.preventDefault(); history.back(); return; }
    if (action === 'new-group') { ev.preventDefault(); navigate('#/group/new'); return; }
    if (action === 'open-group-edit') { ev.preventDefault(); navigate('#/group/' + t.dataset.id + '/edit'); return; }
    if (action === 'go-tab') { ev.preventDefault(); navigate('#/group/' + t.dataset.id + '?tab=' + t.dataset.tab); return; }
    if (action === 'settle') { ev.preventDefault(); navigate('#/group/' + t.dataset.id + '/settle'); return; }

    if (action === 'add-member') {
      ev.preventDefault();
      const app = document.getElementById('app');
      const members = JSON.parse(app.dataset.editingMembers);
      // Read current input values into stash first
      document.querySelectorAll('[data-member-row]').forEach((row, i) => {
        const v = row.querySelector('[data-member-name]').value;
        if (members[i]) members[i].name = v;
      });
      members.push({ id: uid('m'), name: '' });
      app.dataset.editingMembers = JSON.stringify(members);
      const list = document.getElementById('member-list');
      const i = members.length - 1;
      list.insertAdjacentHTML('beforeend',
        '<div class="member-row" data-member-row="' + i + '">' +
          '<input data-member-name="' + i + '" value="" placeholder="Member name" autofocus>' +
          '<button class="del" data-action="remove-member" data-i="' + i + '" aria-label="Remove">' + svgIcon('trash') + '</button>' +
        '</div>');
      list.lastElementChild.querySelector('input').focus();
      return;
    }
    if (action === 'remove-member') {
      ev.preventDefault();
      const app = document.getElementById('app');
      const idx = Number(t.dataset.i);
      const members = JSON.parse(app.dataset.editingMembers);
      // Read current values
      document.querySelectorAll('[data-member-row]').forEach((row, i) => {
        const v = row.querySelector('[data-member-name]').value;
        if (members[i]) members[i].name = v;
      });
      members.splice(idx, 1);
      app.dataset.editingMembers = JSON.stringify(members);
      // Re-render members list
      const html = members.map((m, i) =>
        '<div class="member-row" data-member-row="' + i + '">' +
          (m.isYou
            ? '<span class="you-badge">YOU</span><input data-member-name="' + i + '" value="' + esc(m.name || state.settings.youName) + '" placeholder="Your name">'
            : '<input data-member-name="' + i + '" value="' + esc(m.name) + '" placeholder="Member name">' +
              '<button class="del" data-action="remove-member" data-i="' + i + '" aria-label="Remove">' + svgIcon('trash') + '</button>') +
        '</div>'
      ).join('');
      document.getElementById('member-list').innerHTML = html;
      return;
    }

    if (action === 'save-group') {
      ev.preventDefault();
      const g = readGroupForm();
      if (!g.name) { toast('Trip name is required'); return; }
      if (g.members.length < 2) { toast('Add at least one other person'); return; }
      const isNew = document.getElementById('app').dataset.editingGroupIsNew === '1';
      if (isNew) state.groups.unshift(g);
      else state.groups = state.groups.map((x) => x.id === g.id ? g : x);
      // Migrate references: if a member was removed, drop them from expenses' splits
      const validIds = new Set(g.members.map((m) => m.id));
      for (const e of state.expenses) {
        if (e.groupId !== g.id) continue;
        e.splitBetween = e.splitBetween.filter((id) => validIds.has(id));
        if (!validIds.has(e.paidById)) e.paidById = g.members[0].id;
      }
      save();
      navigate('#/group/' + g.id);
      return;
    }

    if (action === 'delete-group') {
      ev.preventDefault();
      if (!confirm('Delete this trip and all its expenses? This cannot be undone.')) return;
      const id = t.dataset.id;
      state.groups = state.groups.filter((g) => g.id !== id);
      state.expenses = state.expenses.filter((e) => e.groupId !== id);
      state.settlements = state.settlements.filter((s) => s.groupId !== id);
      save();
      navigate('#/groups');
      return;
    }

    if (action === 'save-expense') {
      ev.preventDefault();
      const e = readExpenseForm();
      if (e.amountMinor <= 0) { toast('Amount must be greater than zero'); return; }
      if (!e.splitBetween.length) { toast('Pick at least one person to split with'); return; }
      const isNew = e.isNew; delete e.isNew;
      if (isNew) state.expenses.unshift(e);
      else state.expenses = state.expenses.map((x) => x.id === e.id ? e : x);
      save();
      navigate('#/expense/' + e.id);
      return;
    }

    if (action === 'delete-expense' || action === 'delete-expense-confirm') {
      ev.preventDefault();
      if (!confirm('Delete this expense?')) return;
      const id = t.dataset.id;
      const e = getExpense(id);
      state.expenses = state.expenses.filter((x) => x.id !== id);
      save();
      navigate(e ? '#/group/' + e.groupId : '#/groups');
      return;
    }

    if (action === 'settle-suggest') {
      ev.preventDefault();
      document.getElementById('s-from').value = t.dataset.from;
      document.getElementById('s-to').value = t.dataset.to;
      document.getElementById('s-amount').value = (Number(t.dataset.amount) / 100).toFixed(2);
      return;
    }

    if (action === 'save-settlement') {
      ev.preventDefault();
      const groupId = document.getElementById('app').dataset.settleGroupId;
      const fromId = document.getElementById('s-from').value;
      const toId = document.getElementById('s-to').value;
      const amountMinor = parseAmountToMinor(document.getElementById('s-amount').value);
      const date = document.getElementById('s-date').value || todayISO();
      if (!fromId || !toId || fromId === toId) { toast('Pick two different people'); return; }
      if (amountMinor <= 0) { toast('Amount must be greater than zero'); return; }
      state.settlements.unshift({ id: uid('s'), groupId, fromId, toId, amountMinor, date, createdAt: Date.now() });
      save();
      navigate('#/group/' + groupId);
      return;
    }

    if (action === 'export') {
      ev.preventDefault();
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'splitwise-backup-' + new Date().toISOString().slice(0, 10) + '.json';
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      toast('Backup downloaded');
      return;
    }

    if (action === 'import-pick') {
      ev.preventDefault();
      document.getElementById('a-import-file').click();
      return;
    }

    if (action === 'clear-all') {
      ev.preventDefault();
      if (!confirm('Erase all groups, expenses and settlements? This cannot be undone.')) return;
      if (!confirm('Are you sure? This is final.')) return;
      state = emptyState();
      save();
      navigate('#/groups');
      route();
      return;
    }
  }

  function onChange(ev) {
    const id = ev.target.id;
    if (id === 'a-name') {
      state.settings.youName = ev.target.value.trim() || 'You';
      // Reflect to "You" member across groups
      for (const g of state.groups) {
        const me = g.members.find((m) => m.isYou);
        if (me) me.name = state.settings.youName;
      }
      save();
    }
    if (id === 'a-ccy') {
      state.settings.currency = ev.target.value;
      const locale = ({
        GBP: 'en-GB', USD: 'en-US', EUR: 'de-DE', SAR: 'ar-SA', AED: 'ar-AE',
        JPY: 'ja-JP', INR: 'en-IN', CAD: 'en-CA', AUD: 'en-AU', TRY: 'tr-TR'
      })[state.settings.currency] || 'en-GB';
      state.settings.locale = locale;
      save();
      route();
    }
    if (id === 'a-import-file' && ev.target.files && ev.target.files[0]) {
      const f = ev.target.files[0];
      const reader = new FileReader();
      reader.onload = function () {
        try {
          const parsed = JSON.parse(reader.result);
          if (!parsed || parsed.schemaVersion !== SCHEMA_VERSION) throw new Error('schema');
          if (!Array.isArray(parsed.groups) || !Array.isArray(parsed.expenses) || !Array.isArray(parsed.settlements)) throw new Error('shape');
          if (!confirm('Replace current data with imported backup?')) return;
          state = parsed;
          state.settings = Object.assign(emptyState().settings, state.settings || {});
          save();
          route();
          toast('Backup restored');
        } catch (e) {
          toast('Could not import — invalid backup file');
        }
      };
      reader.readAsText(f);
    }
  }

  // ---------- Toast ----------
  let toastTimer = null;
  function toast(msg) {
    let el = document.querySelector('.toast');
    if (!el) { el = document.createElement('div'); el.className = 'toast'; document.body.appendChild(el); }
    el.textContent = msg;
    el.style.opacity = '1';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.style.opacity = '0'; }, 2200);
  }

  // ---------- Seed a demo on very first run only ----------
  function maybeSeed() {
    if (state.groups.length || state.expenses.length) return;
    if (localStorage.getItem(STORAGE_KEY + '.seeded')) return;
    const g = {
      id: uid('g'),
      name: 'Sample trip',
      emoji: '✈️',
      color: '#c8385f',
      startDate: '',
      endDate: '',
      members: [
        { id: 'm_you', name: state.settings.youName, isYou: true },
        { id: uid('m'), name: 'Friend' }
      ],
      archived: false,
      createdAt: Date.now()
    };
    state.groups.push(g);
    save();
    localStorage.setItem(STORAGE_KEY + '.seeded', '1');
  }

  // ---------- Service worker ----------
  function registerSW() {
    if (!('serviceWorker' in navigator)) return;
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return;
    navigator.serviceWorker.register('./service-worker.js', { scope: './' })
      .catch((e) => console.warn('SW register failed', e));
  }

  // ---------- Boot ----------
  document.addEventListener('DOMContentLoaded', function () {
    maybeSeed();
    document.addEventListener('click', onClick);
    document.addEventListener('change', onChange);
    document.addEventListener('input', onChange);
    window.addEventListener('hashchange', route);
    route();
    registerSW();
  });
})();
