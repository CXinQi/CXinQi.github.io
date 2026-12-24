/* Stands in for the PHP and MySQL server. Every rule here copies one in the real api/ files, but the data lives in
   this browser, so nobody else sees your orders. customer.js, kitchen.js, and status.js are the real files. */
const $ = id => document.getElementById(id);
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};
function keepDoing(job, seconds) {
  const round = async () => { const again = await job(); if (again !== false) setTimeout(round, seconds * 1000); };
  round();
}
const rm = sen => 'RM ' + (sen / 100).toFixed(2);

/* ---------- the "database" ---------- */
const KEY = 'demo-food-stall', MINUTE = 60000;
const NEXT_STATUS = { new: ['cooking', 'cancelled'], cooking: ['ready', 'cancelled'], ready: ['collected'] };

function sample() {
  const now = Date.now();
  const menu = [
    [1, 'Chicken taco', 'Grilled chicken, salsa, and lettuce', 800, 40], [2, 'Beef taco', 'Slow-cooked beef with onion and lime', 1000, 30],
    [3, 'Mushroom taco', 'Fried mushroom with corn and beans', 700, 4], [4, 'Nachos', 'Tortilla chips with melted cheese', 600, 0],
    [5, 'Iced lime tea', 'Freshly squeezed', 400, null]
  ].map(([id, name, description, price_sen, stock]) => ({ id, name, description, price_sen, stock, on_menu: true }));
  const order = (id, customer_name, status, minutes, picks, note = '') => {
    const items = picks.map(([item, quantity]) => ({ id: item, quantity, name: menu[item - 1].name, price_sen: menu[item - 1].price_sen }));
    return { id, code: 'sample' + id, customer_name, note, status, items, total_sen: items.reduce((t, i) => t + i.price_sen * i.quantity, 0), created: now - minutes * MINUTE };
  };
  return { made: now, next: 27, mine: [], menu, orders: [
    order(18, 'Mei', 'collected', 58, [[1, 2], [5, 2]]), order(19, 'Arif', 'collected', 51, [[2, 3]]), order(20, 'Priya', 'collected', 44, [[3, 2], [4, 1], [5, 1]]),
    order(21, 'Daniel', 'collected', 37, [[1, 1], [2, 1], [4, 2]]), order(22, 'Siti', 'ready', 16, [[2, 2], [5, 1]]),
    order(23, 'Jason', 'cooking', 12, [[1, 3], [3, 1]], 'No onions please'), order(24, 'Aina', 'cooking', 6, [[2, 1], [5, 2]]),
    order(25, 'Wei', 'new', 3, [[1, 2]]), order(26, 'Kavi', 'new', 1, [[3, 1], [1, 1], [5, 2]], 'Extra lime')
  ] };
}
let memory = null;                      // used when the browser blocks storage
function load() {
  let data = memory;
  try { data = JSON.parse(localStorage.getItem(KEY)) || memory; } catch {}
  if (!data || Date.now() - data.made > 6 * 60 * MINUTE) { data = sample(); store(data); }   // old samples would all look late
  return data;
}
function store(data) { memory = data; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} }

/* ---------- the "server" ---------- */
const refuse = (message, status) => { throw Object.assign(new Error(message), { status }); };

const API = {
  'api/order_create.php'(data, body) {
    const name = body.name.trim(), note = body.note.trim();
    if (!name) refuse('Enter your name so we can call you.', 400);
    const wanted = Object.entries(body.items).filter(([, n]) => n > 0).map(([id, n]) => [Number(id), n]);
    if (!wanted.length) refuse('Choose something first.', 400);
    if (wanted.reduce((t, [, n]) => t + n, 0) > 20) refuse('For more than 20 items, please order at the stall.', 400);
    if (data.orders.filter(o => data.mine.includes(o.code) && ['new', 'cooking'].includes(o.status)).length >= 3)
      refuse('You already have 3 orders waiting. Please collect one first.', 429);
    const items = wanted.map(([id, quantity]) => {
      const item = data.menu.find(m => m.id === id && m.on_menu);
      if (!item) refuse('Something on the menu changed. Refresh and try again.', 409);
      if (item.stock !== null && item.stock < quantity) refuse(item.stock ? `Only ${item.stock} left: ${item.name}.` : `Sold out: ${item.name}.`, 409);
      return { id, quantity, name: item.name, price_sen: item.price_sen };
    });
    for (const i of items) { const item = data.menu.find(m => m.id === i.id); if (item.stock !== null) item.stock -= i.quantity; }
    const code = Array.from(crypto.getRandomValues(new Uint8Array(10)), b => b.toString(16).padStart(2, '0')).join('');
    data.orders.push({ id: data.next++, code, customer_name: name, note, status: 'new', items, total_sen: items.reduce((t, i) => t + i.price_sen * i.quantity, 0), created: Date.now() });
    data.mine.push(code);
    return { code };
  },
  'api/order_status.php'(data, body, query) {
    const order = data.orders.find(o => o.code === query.get('code')) || refuse('Order not found.', 404);
    return { status: order.status, ahead: data.orders.filter(o => o.id < order.id && ['new', 'cooking'].includes(o.status)).length };
  },
  'api/kitchen_orders.php': data => ({ orders: data.orders.filter(o => NEXT_STATUS[o.status]).map(o => ({ ...o, minutes: Math.floor((Date.now() - o.created) / MINUTE) })) }),
  'api/order_update.php'(data, { id, from, to }) {
    if (!(NEXT_STATUS[from] || []).includes(to)) refuse('That change is not allowed.', 400);
    const order = data.orders.find(o => o.id === id && o.status === from) || refuse('Someone else already updated this order.', 409);
    order.status = to;
    if (to === 'cancelled') for (const i of order.items) { const item = data.menu.find(m => m.id === i.id); if (item && item.stock !== null) item.stock += i.quantity; }
    return { ok: true };
  }
};
async function call(url, body) {
  const [path, query] = url.split('?'), data = load();
  const reply = API[path](data, body, new URLSearchParams(query));
  if (body) store(data);
  return reply;
}

/* ---------- the parts PHP used to print ---------- */
const draw = {
  shop() {
    const items = load().menu.filter(m => m.on_menu);
    $('menu').replaceChildren(...items.map(item => {
      const out = item.stock === 0, words = el('div', {}, el('h2', {}, item.name), el('p', {}, item.description), el('b', {}, rm(item.price_sen)));
      if (!out && item.stock !== null && item.stock <= 5) words.append(' ', el('span', { className: 'few' }, `Only ${item.stock} left`));
      if (out) return el('li', { className: 'out' }, words, el('span', { className: 'gone' }, 'Sold out'));
      const less = el('button', { type: 'button', ariaLabel: `Remove one ${item.name}`, disabled: true }, '\u2212'), more = el('button', { type: 'button', ariaLabel: `Add one ${item.name}` }, '+');
      less.dataset.step = -1; more.dataset.step = 1;
      const pick = el('div', { className: 'pick' }, less, el('output', {}, '0'), more);
      Object.assign(pick.dataset, { id: item.id, price: item.price_sen, max: Math.min(20, item.stock ?? 20) });
      return el('li', {}, words, pick);
    }));
    if (!items.length) $('menu').after(el('p', { className: 'blank' }, 'The stall has nothing on the menu right now.'));
  },
  order() {
    const order = load().orders.find(o => o.code === new URLSearchParams(location.search).get('code'));
    $('missing').hidden = !!order;
    $('banner').hidden = $('found').hidden = !order;
    if (!order) return false;
    Object.assign($('banner').dataset, { code: order.code, status: order.status });
    $('number').textContent = order.id;
    $('for').textContent = 'For ' + order.customer_name;
    $('lines').replaceChildren(...order.items.map(i => el('tr', {}, el('td', {}, `${i.quantity} x ${i.name}`), el('td', {}, rm(i.price_sen * i.quantity)))),
      el('tr', { className: 'sum' }, el('td', {}, 'Pay at the stall'), el('td', {}, rm(order.total_sen))));
    $('note').textContent = order.note ? 'Note: ' + order.note : '';
    return true;
  },
  sales() {
    const items = {}, today = new Date().toDateString();
    const orders = load().orders.filter(o => o.status !== 'cancelled' && (o.code.startsWith('sample') || new Date(o.created).toDateString() === today));
    for (const o of orders) for (const i of o.items) { const row = items[i.id] ??= { name: i.name, sold: 0, total: 0 }; row.sold += i.quantity; row.total += i.quantity * i.price_sen; }
    const rows = Object.values(items).sort((a, b) => b.sold - a.sold || a.name.localeCompare(b.name)), most = rows[0]?.sold;
    $('figure').replaceChildren(el('b', {}, rm(orders.reduce((t, o) => t + o.total_sen, 0))), ` from ${orders.length} ${orders.length === 1 ? 'order' : 'orders'}`);
    $('rows').replaceChildren(...rows.map(r => {
      const bar = el('i'); bar.style.width = Math.round(100 * r.sold / most) + '%';
      return el('tr', {}, el('td', {}, r.name, bar), el('td', {}, String(r.sold)), el('td', {}, rm(r.total)));
    }));
  },
  stock(message = '') {
    const field = (label, name, value, props = {}) => { const input = el('input', { name, value, ...props }); return el('label', { className: props.wide ? 'wide' : '' }, label, input); };
    const form = item => {
      const f = el('form', { className: 'edit' });
      if (!item.id) f.append(el('h2', {}, 'Add an item'));
      f.append(field('Name', 'name', item.name, { maxLength: 60, required: true }), field('Description', 'description', item.description, { maxLength: 160, wide: true }),
        field('Price (RM)', 'price', item.price_sen === null ? '' : (item.price_sen / 100).toFixed(2), { inputMode: 'decimal', required: true }), field('Stock', 'stock', item.stock ?? '', { inputMode: 'numeric' }));
      if (item.id) f.append(el('label', { className: 'tick' }, el('input', { type: 'checkbox', name: 'on_menu', checked: item.on_menu }), ' On the menu'));
      f.append(el('button', {}, item.id ? 'Save' : 'Add'));
      f.onsubmit = e => {
        e.preventDefault();
        const v = Object.fromEntries(new FormData(f)), data = load(), name = v.name.trim(), price = v.price.trim(), stock = v.stock.trim();
        if (!name) return draw.say('Enter a name of up to 60 characters and a description of up to 160.');
        if (!/^\d{1,4}(\.\d{1,2})?$/.test(price)) return draw.say('Enter the price like 8.50.');
        if (!/^\d{0,4}$/.test(stock)) return draw.say('Stock must be a whole number, or blank for unlimited.');
        const target = item.id ? data.menu.find(m => m.id === item.id) : { id: Math.max(...data.menu.map(m => m.id)) + 1, stock: null, on_menu: true };
        Object.assign(target, { name, description: v.description.trim(), price_sen: Math.round(price * 100) });
        if (item.id) target.on_menu = 'on_menu' in v; else data.menu.push(target);
        if (stock !== String(item.stock ?? '')) target.stock = stock === '' ? null : Number(stock);
        store(data);
        draw.stock('Saved.');
      };
      return f;
    };
    $('forms').replaceChildren(...[...load().menu].sort((a, b) => b.on_menu - a.on_menu || a.id - b.id).map(form), form({ id: 0, name: '', description: '', price_sen: null, stock: null }));
    draw.say(message);
  },
  say(text) { $('message').textContent = text; if (text) $('message').scrollIntoView({ block: 'center' }); }
};
$('reset').onclick = () => { store(sample()); location.href = document.body.classList.contains('staff') ? location.pathname : 'index.html'; };
