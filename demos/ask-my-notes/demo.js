/* Stands in for the Flask server. It answers the same two requests as the real app, from saved.js. */
const wait = ms => new Promise(done => setTimeout(done, ms));
const json = (data, status = 200) => new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json' } });
const match = text => Object.keys(SAVED.answers).find(q => q.toLowerCase().replace(/\W/g, '') === text.toLowerCase().replace(/\W/g, ''));

window.fetch = async (url, options = {}) => {
  if (url === '/api/documents' && !options.method) return json(SAVED.documents);
  if (url !== '/api/ask') return json({ error: 'This part is switched off in the demo.' }, 400);
  const found = match(JSON.parse(options.body).question);
  if (!found) return json({ error: 'This demo only has the eight saved answers. Pick one of the questions below.' }, 400);
  const text = new TextEncoder();
  return new Response(new ReadableStream({
    async start(out) {
      for (const line of SAVED.answers[found]) {
        await wait(line.sources ? 450 : line.checked ? 250 : 22);   // roughly the pace of the real model
        out.enqueue(text.encode(JSON.stringify(line) + '\n'));
      }
      out.close();
    }
  }));
};

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('saved');
  for (const question of Object.keys(SAVED.answers)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = question;
    button.onclick = () => {
      if (document.getElementById('send').disabled) return;
      document.getElementById('question').value = question;
      document.getElementById('ask').requestSubmit();
    };
    list.append(button);
  }
});
