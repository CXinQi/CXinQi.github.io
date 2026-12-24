const picks = [...document.querySelectorAll('.pick')], cart = {};

const show = () => {
  const count = Object.values(cart).reduce((a, b) => a + b, 0);
  let total = 0;
  for (const pick of picks) {
    const n = cart[pick.dataset.id] || 0;
    total += n * pick.dataset.price;
    pick.querySelector('output').textContent = n;
    pick.querySelector('[data-step="-1"]').disabled = !n;
    pick.querySelector('[data-step="1"]').disabled = n >= pick.dataset.max || count >= 20;
  }
  $('go').disabled = !count;
  $('go').textContent = count ? `Order ${count} ${count === 1 ? 'item' : 'items'}, RM ${(total / 100).toFixed(2)}` : 'Choose something to order';
};

for (const pick of picks) pick.onclick = e => {
  const step = Number(e.target.dataset.step);
  if (!step) return;
  cart[pick.dataset.id] = (cart[pick.dataset.id] || 0) + step;
  show();
};

$('order').onsubmit = async e => {
  e.preventDefault();
  $('go').disabled = true;           // stops a double tap from ordering twice
  $('error').textContent = '';
  try {
    const { code } = await call('api/order_create.php', { name: $('name').value, note: $('note').value, items: cart });
    location.href = 'order.html?code=' + code;
  } catch (error) {
    $('error').textContent = error.message;
    show();
  }
};
/* After pressing Back, start with an empty cart instead of the order that was just sent. */
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });
show();
