/* What each project panel shows. The cards themselves are in index.html, so they work without this file. */
const PROJECTS = {
  'regression-tracing': {
    about: 'When a test that used to pass starts failing, someone has to work out which change broke it. This system does that search and explains the result.',
    steps: ['It checks the GitHub repository every minute and runs the tests in an offline Docker container.', 'It runs a failing test several times, so an unreliable test is not blamed on a person.', 'It uses git bisect to narrow the changes down to the one commit that broke the test.', 'A local AI model explains the cause, and the answer is checked against the evidence.', 'The author gets one message on Discord.'],
    tools: 'Python, FastAPI, PostgreSQL, Docker, Ollama (Qwen2.5-Coder 1.5B), HTML, CSS, JavaScript',
    part: 'I redesigned the interface of all 8 web pages and built the feature that saves user profiles.',
    note: 'The demo shows the real pages with made-up cases. It is view only.'
  },
  'ucsi-gpt': {
    about: 'A web portal where students and staff ask an AI about university documents. What each person can open depends on their role.',
    steps: ['A user signs in, and the menu changes to match their role: student, staff, or admin.', 'A question is compared with the university documents to find the closest passages.', 'A language model running on the same computer answers from those passages.', 'Staff can also open a dashboard that flags students at risk of failing, using a Random Forest model.'],
    tools: 'Python, Flask, Streamlit, MySQL, FAISS, sentence-transformers, scikit-learn, LM Studio',
    part: 'I worked with my teammates on the overall system, including the user interface and features.',
    note: 'The demo shows the portal pages with made-up users. It does not include the AI chat or the dashboard, and it is not an official UCSI University site.'
  },
  'eventhub': {
    about: 'One place to publish events and sign up for them, with separate views for attendees, organizers, and admins.',
    steps: ['An organizer creates an event with a category, date, venue, and capacity.', 'Attendees browse, filter by category, and register or cancel.', 'Registration closes by itself when the event is full.', 'Admins manage the users and categories.'],
    tools: 'PHP, MySQL, JavaScript, jQuery, AJAX, HTML, CSS',
    part: 'I developed most of this group project, including event creation, registration, capacity limits, and category filters. I also designed the 5-table database and the role-based access.',
    note: 'The demo keeps its data in your browser. The full version uses PHP and MySQL.'
  },
  'exotic-pet-care': {
    about: 'Care guides for chameleons, iguanas, savannah monitors, rabbits, and ball pythons, with a feeding schedule that follows your clock.',
    steps: ['Pick an animal and set its age, weight, or last meal.', 'The page works out the next meal and the tasks for today.', 'Tick off each task as you do it. Your settings stay in your browser.', 'Every guide links its sources and says where they disagree.'],
    tools: 'HTML, CSS, JavaScript',
    note: 'The link opens the full site. It does not replace a vet.'
  },
  'food-stall': {
    about: 'Customers order from their phone, and the kitchen sees each order on a live board.',
    steps: ['A customer scans a QR code, picks from the menu, and orders.', 'The order appears on the kitchen board, and the stock goes down.', 'Staff move it from new to cooking to ready, and the customer\u2019s page updates by itself.', 'The sales page adds up what sold that day.'],
    tools: 'PHP, MySQL, JavaScript, HTML, CSS',
    note: 'The demo keeps its data in your browser. Open the customer page and the kitchen board in two tabs to watch them update.'
  },
  'ask-my-notes': {
    about: 'Ask a question about your lecture notes and get an answer that shows the page it came from.',
    steps: ['Add notes as PDF, TXT, or MD files.', 'The app finds the closest passages, by meaning and by exact words.', 'A small language model on your own computer writes an answer from them.', 'Each sentence is checked against the passages. Anything the notes do not support is underlined.'],
    tools: 'Python, Flask, SQLite, Ollama, JavaScript',
    note: 'The demo has eight saved answers from the real app. The full version needs a computer that can run the model.'
  }
};

const root = document.documentElement, panel = document.getElementById('panel');
root.classList.add('js');

const el = (tag, props = {}, ...children) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
};

function fill(id) {
  const project = PROJECTS[id], card = document.getElementById(id), picture = card.querySelector('img');
  const info = [
    el('img', { src: picture.src, alt: picture.alt, width: 1200, height: 750 }),
    el('h2', { id: 'panel-title' }, card.querySelector('h3').textContent),
    el('p', {}, project.about),
    el('div', { className: 'actions' }, el('a', { className: 'btn', href: card.querySelector('h3 a').href }, 'Open the demo')),
    el('p', { className: 'note' }, project.note),
    el('h3', {}, 'How it works'),
    el('ol', {}, ...project.steps.map(step => el('li', {}, el('span', {}, step)))),
    el('h3', {}, 'Built with'),
    el('p', {}, project.tools)
  ];
  if (project.part) info.push(el('div', { className: 'part' }, el('h3', {}, 'My part'), el('p', {}, project.part)));
  panel.querySelector('.bar span').textContent = card.querySelector('.kind').textContent;
  panel.querySelector('.info').replaceChildren(...info);
}

/* Opening a panel adds a step to the browser history, so the Back button closes it. */
function open(id) {
  fill(id);
  panel.showModal();
  panel.scrollTop = 0;
  root.style.overflow = 'hidden';
}
for (const id of Object.keys(PROJECTS)) {
  document.getElementById(id).querySelector('h3 a').addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey) return;      // a new tab goes straight to the demo
    event.preventDefault();
    history.pushState({ project: id }, '');
    open(id);
  });
}
panel.addEventListener('close', () => {
  root.style.overflow = '';
  if (history.state?.project) history.back();
});
panel.addEventListener('click', event => { if (event.target === panel || event.target.closest('.shut')) panel.close(); });
addEventListener('popstate', event => {
  if (event.state?.project) { if (!panel.open) open(event.state.project); }
  else if (panel.open) panel.close();
});
if (history.state?.project) open(history.state.project);               // coming back from a demo

/* Cards rise into place the first time they scroll into view. */
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const watch = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.remove('below'); watch.unobserve(entry.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.card').forEach(card => {
    if (card.getBoundingClientRect().top > innerHeight) { card.classList.add('below'); watch.observe(card); }
  });
}
