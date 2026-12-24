const WORDS = {
  new: ['We have your order', n => n ? `${n} ${n === 1 ? 'order' : 'orders'} ahead of you.` : 'You are next.'],
  cooking: ['We are making it now', () => 'Almost there.'],
  ready: ['Ready to collect', () => 'Show this number at the stall.'],
  collected: ['Enjoy your food', () => 'Thanks for ordering.'],
  cancelled: ['Order cancelled', () => 'Please ask at the stall.']
};
const banner = $('banner'), order = ['new', 'cooking', 'ready', 'collected'];

const show = (status, ahead) => {
  if (status === 'ready' && banner.dataset.status !== 'ready') navigator.vibrate?.([200, 100, 200]);
  banner.dataset.status = status;
  $('headline').textContent = WORDS[status][0];
  $('detail').textContent = ahead === null ? '' : WORDS[status][1](ahead);
  document.title = `${WORDS[status][0]} - order ${banner.querySelector('strong').textContent}`;
  $('steps').hidden = status === 'cancelled';
  for (const li of $('steps').children) li.classList.toggle('done', order.indexOf(li.dataset.step) <= order.indexOf(status));
};
show(banner.dataset.status, null);
keepDoing(async () => {
  try {
    const { status, ahead } = await call('api/order_status.php?code=' + banner.dataset.code);
    show(status, ahead);
    return !['collected', 'cancelled'].includes(status);
  } catch (error) { $('detail').textContent = error.message; }
}, 4);
