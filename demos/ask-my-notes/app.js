const $ = id => document.getElementById(id);

/* Build an element. Text always goes in as text, never as HTML, so notes and answers cannot run code. */
const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

/* ---------- notes list ---------- */
async function showDocs() {
  const docs = await (await fetch('/api/documents')).json();
  $('docs').replaceChildren(...docs.map(d => {
    const link = el('a', { href: 'sample/database-notes.pdf', target: '_blank' }, d.name,
      el('span', {}, `${d.pages} ${d.pages === 1 ? 'page' : 'pages'}`));
    const remove = el('button', { type: 'button', ariaLabel: `Remove ${d.name}` }, 'Remove');
    remove.onclick = async () => {
      if (!confirm(`Remove "${d.name}" from this app? Your original file is not touched.`)) return;
      await fetch(`/api/documents/${d.id}`, { method: 'DELETE' });
      showDocs();
    };
    return el('li', {}, link, remove);
  }));
}

function hint(text, bad = false) {
  $('hint').textContent = text;
  $('hint').classList.toggle('bad', bad);
}

async function addFiles(files) {
  const failed = [];
  let wordsOnly = false;
  for (const file of files) {
    hint(`Reading ${file.name}...`);
    const body = new FormData();
    body.append('file', file);
    try {
      const reply = await fetch('/api/documents', { method: 'POST', body });
      const result = await reply.json();
      if (!reply.ok) failed.push(`${file.name}: ${result.error}`);
      else if (!result.by_meaning) wordsOnly = true;
    } catch { failed.push(`${file.name}: the app did not respond.`); }
    await showDocs();
  }
  if (failed.length) hint(failed.join(' '), true);
  else if (wordsOnly) hint('Added, but the search model is not running, so search only matches exact words.', true);
  else hint('Added. Ask away, or add more.');
}

$('file').onchange = e => { addFiles([...e.target.files]); e.target.value = ''; };
for (const type of ['dragover', 'dragleave', 'drop']) {
  $('drop').addEventListener(type, e => {
    e.preventDefault();
    $('drop').classList.toggle('over', type === 'dragover');
    if (type === 'drop') addFiles([...e.dataTransfer.files]);
  });
}

/* ---------- answers ---------- */
/* Highlight the question's words inside a passage. */
function highlighted(text, question) {
  const wanted = (question.toLowerCase().match(/[a-z0-9]{4,}/g) || []).map(w => w.replace(/s$/, ''));
  return text.split(/(\w+)/).map(part =>
    wanted.some(w => part.toLowerCase().startsWith(w)) ? el('mark', {}, part) : part);
}

function sourceCard(s, n, question) {
  const page = s.kind === 'pdf' ? `, page ${s.page}` : '';
  return el('details', {}, el('summary', {}, `[${n}] ${s.name}${page}`),
    el('p', {}, ...highlighted(s.text, question)),
    el('a', { href: `sample/database-notes.pdf#page=${s.page}`, target: '_blank' },
      s.kind === 'pdf' ? `Open page ${s.page}` : 'Open file'));
}

/* A number after a sentence. Clicking it opens the passage that supports the sentence. */
function citation(n, cards) {
  const button = el('button', { type: 'button', ariaLabel: `Show source ${n}` }, String(n));
  button.onclick = () => {
    cards.forEach((c, i) => c.classList.toggle('hit', i === n - 1));
    cards[n - 1].open = true;
    cards[n - 1].scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  };
  return button;
}

/* Swap the raw answer for the checked one: citations on supported sentences, a warning on the rest. */
function showChecked(box, sentences, cards) {
  const unsupported = sentences.filter(s => !s.ok).length;
  if (unsupported && !sentences.some(s => s.source)) {
    box.replaceChildren(el('p', { className: 'warn' }, 'I couldn\'t find an answer to that in your notes. The closest passages are below.'));
    return;
  }
  box.replaceChildren(...sentences.flatMap(s => {
    const text = s.text.trimEnd(), gap = s.text.slice(text.length);
    if (s.source) return [text + ' ', citation(s.source, cards), gap];
    return [s.ok ? text : el('span', { className: 'unsure' }, text), gap];
  }));
  cards[sentences.find(s => s.source)?.source - 1]?.setAttribute('open', '');   // show the evidence straight away
  if (unsupported) box.append(el('p', { className: 'warn' }, 'The underlined part is not in the passages below, so check it before you use it.'));
}

$('ask').onsubmit = async e => {
  e.preventDefault();
  const question = $('question').value.trim();
  if (!question || $('send').disabled) return;
  $('question').value = '';
  $('send').disabled = true;
  $('empty')?.remove();

  const box = el('div', { className: 'a wait' }, 'Searching your notes...');
  const sources = el('div', { className: 'src' });
  const turn = el('section', { className: 'turn' }, el('p', { className: 'q' }, question), box, sources);
  $('chat').append(turn);
  turn.scrollIntoView({ block: 'start', behavior: 'smooth' });
  let cards = [], started = false;

  const handle = message => {
    if (message.error) throw new Error(message.error);
    if (message.sources) {
      cards = message.sources.map((s, i) => sourceCard(s, i + 1, question));
      sources.append(...cards);
      if (cards.length) box.textContent = 'Reading the best matches...';
    }
    if (message.text) {
      if (!started) { box.textContent = ''; box.classList.remove('wait'); started = true; }
      box.textContent += message.text;
    }
    if (message.checked) showChecked(box, message.checked, cards);
  };

  try {
    const reply = await fetch('/api/ask', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ question }) });
    if (!reply.ok) throw new Error((await reply.json()).error);
    const reader = reply.body.pipeThrough(new TextDecoderStream()).getReader();
    let waiting = '';
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      const lines = (waiting + value).split('\n');
      waiting = lines.pop();               // the last line may be incomplete, so keep it for the next round
      lines.filter(Boolean).forEach(line => handle(JSON.parse(line)));
    }
  } catch (error) {
    box.className = 'a bad';
    box.textContent = error.message || 'Something went wrong. Try again.';
  }
  $('send').disabled = false;
  $('question').focus();
};

showDocs();
