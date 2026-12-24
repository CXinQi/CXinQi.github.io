const NEXT = { new: ['cooking', 'Start cooking'], cooking: ['ready', 'Mark ready'], ready: ['collected', 'Paid and collected'] };
let last = '';

const move = async (order, to, button) => {
  button.disabled = true;
  $('error').textContent = '';
  try { await call('api/order_update.php', { id: order.id, from: order.status, to }); }
  catch (error) { $('error').textContent = error.message; }
  await refresh();
};

const ticket = order => {
  const [to, label] = NEXT[order.status];
  const go = el('button', { type: 'button', className: 'main' }, label);
  go.onclick = () => move(order, to, go);
  const card = el('article', { className: order.minutes >= 10 && order.status !== 'ready' ? 'late' : '' },
    el('h3', {}, `${order.id} `, el('span', {}, order.customer_name)),
    el('p', { className: 'age' }, order.minutes < 1 ? 'Just now' : `${order.minutes} min ago`),
    el('ul', {}, ...order.items.map(i => el('li', {}, el('b', {}, `${i.quantity} x `), i.name))));
  if (order.note) card.append(el('p', { className: 'note' }, order.note));
  if (order.status === 'ready') card.append(el('p', {}, `Collect RM ${(order.total_sen / 100).toFixed(2)}`));
  card.append(go);
  if (order.status !== 'ready') {
    const cancel = el('button', { type: 'button' }, 'Cancel');
    cancel.onclick = () => { if (confirm(`Cancel order ${order.id} for ${order.customer_name}?`)) move(order, 'cancelled', cancel); };
    card.append(cancel);
  }
  return card;
};

async function refresh() {
  try {
    const { orders } = await call('api/kitchen_orders.php');
    if ($('error').dataset.offline) { $('error').textContent = ''; delete $('error').dataset.offline; }
    const now = JSON.stringify(orders);
    if (now === last) return;          // nothing changed, so leave the buttons alone while someone is tapping
    last = now;
    for (const status of Object.keys(NEXT)) {
      const mine = orders.filter(o => o.status === status);
      $(status).replaceChildren(...mine.map(ticket));
      $('n-' + status).textContent = mine.length;
    }
  } catch (error) {
    if (error.status === 401) { location.href = 'index.html'; return false; }
    $('error').textContent = error.message;
    $('error').dataset.offline = 1;
  }
}
keepDoing(refresh, 3);
