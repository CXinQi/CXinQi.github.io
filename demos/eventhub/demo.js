/* EventHub without its PHP and MySQL server. The pages, wording, and rules follow the real PHP files. The data lives in
   this browser, so nobody else sees what you create. */
const $ = selector => document.querySelector(selector);
const KEY = 'demo-eventhub', DAY = 86400000;
const e = text => String(text ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const CATEGORIES = { 1: 'Conference', 2: 'Workshop', 3: 'Concert', 4: 'Sports', 5: 'Networking' };
const BY_NAME = Object.entries(CATEGORIES).sort((a, b) => a[1].localeCompare(b[1]));
const USERS = { attendee: { id: 3, name: 'Adam Attendee', email: 'attendee@eventhub.test' }, organizer: { id: 2, name: 'Olivia Organizer', email: 'organizer@eventhub.test' } };

/* ---------- data ---------- */
function sample() {
  const day = (n, hour) => { const d = new Date(Date.now() + n * DAY); d.setHours(hour, 0, 0, 0); return stamp(d); };
  const event = (id, title, description, category, organizer, venue, date, capacity, others) => ({ id, title, description, category, organizer, venue, date, capacity, others });
  return { made: Date.now(), next: 7, mine: [1], role: 'attendee', flash: null,
    profiles: { attendee: { phone: '', organization: 'Sample University', bio: '' }, organizer: { phone: '', organization: 'Sample Events Club', bio: 'Runs workshops for students.' } },
    events: [
      event(1, 'Tech Future Conference', 'A full-day conference on AI, cloud and modern software.', 1, 2, 'Main Hall', day(34, 9), 200, 143),
      event(2, 'Intro to Web Development', 'Beginner workshop on HTML, CSS, PHP and MySQL.', 2, 2, 'Computer Lab 3', day(9, 14), 40, 31),
      event(3, 'UI/UX Design Sprint', 'Design thinking: build a prototype in one afternoon.', 2, 2, 'Innovation Studio', day(16, 10), 30, 30),
      event(4, 'Campus Acoustic Night', 'Student bands and solo singers. Bring a friend.', 3, 9, 'Open Air Stage', day(5, 20), 120, 88),
      event(5, 'Futsal Friendly Cup', 'Teams of five. Register each player.', 4, 9, 'Sports Complex, Court 2', day(21, 8), 60, 42),
      event(6, 'Meet the Alumni', 'Talk to graduates working in software, design and data.', 5, 2, 'Library Lounge', day(12, 18), 50, 48)
    ] };
}
const stamp = d => new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
let memory = null;                                        // used when the browser blocks storage
function load() {
  let data = memory;
  try { data = JSON.parse(localStorage.getItem(KEY)) || memory; } catch {}
  if (!data || Date.now() - data.made > 4 * DAY) save(data = sample());      // keeps the sample events in the future
  return data;
}
function save(data) { memory = data; try { localStorage.setItem(KEY, JSON.stringify(data)); } catch {} }

const taken = (db, ev) => ev.others + (db.mine.includes(ev.id) ? 1 : 0);
const organizerName = ev => ev.organizer === USERS.organizer.id ? USERS.organizer.name : 'Campus Clubs Office';
const byDate = (a, b) => a.date.localeCompare(b.date);
const time = d => d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
const shortDate = s => { const d = new Date(s); return `${String(d.getDate()).padStart(2, '0')} ${d.toLocaleString('en-GB', { month: 'short' }).slice(0, 3)} ${d.getFullYear()}, ${time(d)}`; };
const longDate = s => new Date(s).toLocaleDateString('en-GB', { weekday: 'long' }) + ', ' + shortDate(s).replace(', ', ' - ');
const flash = (db, type, message) => { db.flash = { type, message }; save(db); };
const go = path => { if (location.hash === '#' + path) render(); else location.hash = path; };

/* ---------- pages, one per PHP file ---------- */
const PAGES = {
  '/'(db, id, query) {                                                                       // index.php
    const chosen = Number(query.get('category')) || 0, now = stamp(new Date());
    const events = db.events.filter(ev => ev.date >= now && (!chosen || ev.category === chosen)).sort(byDate);
    return `<section class="hero"><h1>Discover &amp; Join Amazing Events</h1><p>EventHub brings conferences, workshops, concerts and more into one place.</p></section>
      <form class="form-group" style="max-width:320px;"><label for="category">Filter by category</label><select id="category"><option value="0">All categories</option>
      ${BY_NAME.map(([n, name]) => `<option value="${n}" ${Number(n) === chosen ? 'selected' : ''}>${name}</option>`).join('')}</select></form>
      <h2 class="page-title mt-20">Upcoming Events</h2><div class="grid">${events.map(ev => `<div class="card"><span class="badge">${CATEGORIES[ev.category]}</span><h3>${e(ev.title)}</h3>
      <p class="meta">📍 ${e(ev.venue)}</p><p class="meta">📅 ${shortDate(ev.date)}</p><p class="meta">👤 By ${e(organizerName(ev))}</p><p class="meta">${ev.capacity - taken(db, ev)} seat(s) left</p>
      <a class="btn btn-small mt-20" href="#/event/${ev.id}" aria-label="View ${e(ev.title)}">View &amp; Register</a></div>`).join('') || '<p class="text-muted">No upcoming events found.</p>'}</div>`;
  },
  '/event'(db, id) {                                                                         // event_view.php
    const ev = db.events.find(x => x.id === id);
    if (!ev) return '<p class="flash flash-error">Event not found.</p>';
    const left = ev.capacity - taken(db, ev);
    const action = db.role !== 'attendee' ? '<p class="text-muted">Only attendee accounts can register for events.</p>'
      : db.mine.includes(id) ? '<span class="flash flash-success" style="display:inline-block;">You are registered ✔</span> <button class="btn btn-danger btn-small" data-do="cancel">Cancel Registration</button>'
      : left <= 0 ? '<p class="flash flash-error" style="display:inline-block;">Sorry, this event is full.</p>'
      : '<button class="btn" data-do="register">Register for this Event</button>';
    return `<div class="form-box wide"><span class="badge">${CATEGORIES[ev.category]}</span><h2 style="text-align:left;">${e(ev.title)}</h2><p class="meta">📅 ${longDate(ev.date)}</p><p class="meta">📍 ${e(ev.venue)}</p>
      <p class="meta">👤 Organized by ${e(organizerName(ev))}</p><p class="meta"><strong>${left}</strong> of ${ev.capacity} seats available</p><hr style="margin:16px 0; border:none; border-top:1px solid #e5e7eb;">
      <p>${e(ev.description).replace(/\n/g, '<br>')}</p><div class="mt-20" data-event="${id}">${action}</div></div><p class="center mt-20"><a href="#/">&larr; Back to all events</a></p>`;
  },
  '/dashboard'(db) {                                                                         // dashboard.php
    const mine = db.events.filter(ev => ev.organizer === USERS.organizer.id);
    const stat = (n, label) => `<div class="stat"><div class="num">${n}</div><div class="label">${label}</div></div>`;
    return `<h1 class="page-title">Hi ${USERS[db.role].name} 👋</h1><p class="text-muted">You are logged in as <strong>${db.role}</strong>.</p><div class="stat-row mt-20">${db.role === 'organizer'
      ? stat(mine.length, 'My Events') + stat(mine.reduce((t, ev) => t + taken(db, ev), 0), 'Total Sign-ups') + '<div class="stat"><a class="btn" href="#/create">+ Create Event</a></div>'
      : stat(db.mine.length, 'Events Joined') + '<div class="stat"><a class="btn" href="#/">Browse Events</a></div><div class="stat"><a class="btn btn-secondary" href="#/registrations">My Registrations</a></div>'}</div>`;
  },
  '/registrations'(db) {                                                                     // my_registrations.php
    const rows = db.events.filter(ev => db.mine.includes(ev.id)).sort(byDate);
    return `<h1 class="page-title">My Registrations</h1>${rows.length ? `<table class="data"><thead><tr><th>Event</th><th>Category</th><th>Venue</th><th>Date</th><th>Action</th></tr></thead><tbody>
      ${rows.map(ev => `<tr><td>${e(ev.title)}</td><td>${CATEGORIES[ev.category]}</td><td>${e(ev.venue)}</td><td>${shortDate(ev.date)}</td><td><a class="btn btn-small" href="#/event/${ev.id}" aria-label="View ${e(ev.title)}">View</a></td></tr>`).join('')}</tbody></table>`
      : '<p class="text-muted">You haven\'t registered for any events yet. <a href="#/">Browse events</a>.</p>'}`;
  },
  '/my-events'(db) {                                                                         // my_events.php
    const rows = db.events.filter(ev => ev.organizer === USERS.organizer.id).sort(byDate);
    return `<h1 class="page-title">My Events</h1><a href="#/create" class="btn mt-20">+ Create New Event</a><div class="mt-20">${rows.length ? `<table class="data"><thead><tr><th>Title</th><th>Category</th><th>Venue</th><th>Date</th><th>Sign-ups</th><th>Actions</th></tr></thead><tbody>
      ${rows.map(ev => `<tr><td>${e(ev.title)}</td><td>${CATEGORIES[ev.category]}</td><td>${e(ev.venue)}</td><td>${shortDate(ev.date)}</td><td>${taken(db, ev)} / ${ev.capacity}</td>
      <td><a class="btn btn-small" href="#/edit/${ev.id}" aria-label="Edit ${e(ev.title)}">Edit</a> <button class="btn btn-small btn-danger" data-delete="${ev.id}" aria-label="Delete ${e(ev.title)}">Delete</button></td></tr>`).join('')}</tbody></table>`
      : '<p class="text-muted">You have not created any events yet.</p>'}</div>`;
  },
  '/create': () => eventForm({ title: '', description: '', category: 0, venue: '', date: '', capacity: 50 }),          // event_create.php
  '/edit'(db, id) {                                                                                                     // event_edit.php
    const ev = db.events.find(x => x.id === id && x.organizer === USERS.organizer.id);
    return ev ? eventForm(ev, id) : '<p class="flash flash-error">Event not found or you do not have permission to edit it.</p>';
  },
  '/profile'(db) {                                                                                                      // profile.php
    const p = db.profiles[db.role], u = USERS[db.role];
    return `<div class="form-box wide"><h2>My Profile</h2><p class="text-muted" style="margin-bottom:16px;">${u.name}, ${u.email}</p><form id="profile">
      <div class="form-group"><label for="organization">Organization</label><input id="organization" name="organization" maxlength="100" value="${e(p.organization)}"></div>
      <div class="form-group"><label for="bio">Short Bio</label><textarea id="bio" name="bio">${e(p.bio)}</textarea></div><button class="btn">Save Profile</button></form></div>`;
  }
};
const ONLY = { '/registrations': 'attendee', '/my-events': 'organizer', '/create': 'organizer', '/edit': 'organizer' };

function eventForm(ev, id = 0, errors = []) {
  return `<div class="form-box wide"><h2>${id ? 'Edit Event' : 'Create a New Event'}</h2>${errors.length ? `<div class="flash flash-error" role="alert"><ul style="margin-left:18px;">${errors.map(x => `<li>${x}</li>`).join('')}</ul></div>` : ''}
    <form id="event" data-id="${id}" novalidate><div class="form-group"><label for="title">Event Title</label><input id="title" name="title" maxlength="150" value="${e(ev.title)}"></div>
    <div class="form-group"><label for="category_id">Category</label><select id="category_id" name="category">${id ? '' : '<option value="0">-- Select a category --</option>'}${BY_NAME.map(([n, name]) => `<option value="${n}" ${Number(n) === Number(ev.category) ? 'selected' : ''}>${name}</option>`).join('')}</select></div>
    <div class="form-group"><label for="venue">Venue</label><input id="venue" name="venue" maxlength="150" value="${e(ev.venue)}"></div><div class="form-group"><label for="date">Date &amp; Time</label><input type="datetime-local" id="date" name="date" value="${e(ev.date)}"></div>
    <div class="form-group"><label for="capacity">Capacity (max attendees)</label><input type="number" id="capacity" name="capacity" min="1" value="${e(ev.capacity)}"></div><div class="form-group"><label for="description">Description</label><textarea id="description" name="description">${e(ev.description)}</textarea></div>
    <button class="btn">${id ? 'Save Changes' : 'Create Event'}</button> <a href="#/my-events" class="btn btn-secondary">Cancel</a></form></div>`;
}

/* ---------- drawing ---------- */
function render(focus = true) {
  const db = load(), [path, search] = (location.hash.slice(1) || '/').split('?');
  const [, name = '', id] = path.split('/');
  let key = '/' + name;
  if (!Object.hasOwn(PAGES, key)) key = '/';
  if (ONLY[key] && ONLY[key] !== db.role) key = '/dashboard';                                 // require_role() in the real app
  const links = [['/', 'Browse Events'], ['/dashboard', 'Dashboard'], ...(db.role === 'organizer' ? [['/create', 'Create Event'], ['/my-events', 'My Events']] : [['/registrations', 'My Registrations']]), ['/profile', 'Profile']];
  $('#links').innerHTML = links.map(([to, label]) => `<a href="#${to}"${to === key ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  document.querySelectorAll('[data-role]').forEach(b => b.toggleAttribute('aria-current', b.dataset.role === db.role));
  const note = db.flash ? `<div class="flash flash-${db.flash.type}" role="status">${e(db.flash.message)}</div>` : '';
  if (db.flash) { db.flash = null; save(db); }
  $('#main').innerHTML = note + PAGES[key](db, Number(id), new URLSearchParams(search));
  if (focus) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
}

/* ---------- actions ---------- */
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const db = load();
  if (button.dataset.role) { db.role = button.dataset.role; save(db); go('/dashboard'); }
  if (button.id === 'reset') { save({ ...sample(), role: db.role }); go('/'); }
  if (button.dataset.do) {                                                                    // register_event.php
    const id = Number(button.parentElement.dataset.event), ev = db.events.find(x => x.id === id);
    if (button.dataset.do === 'cancel') { db.mine = db.mine.filter(x => x !== id); flash(db, 'info', 'Your registration has been cancelled.'); }
    else if (taken(db, ev) >= ev.capacity) flash(db, 'error', 'This event is already full.');
    else { db.mine.push(id); flash(db, 'success', 'You are now registered for this event!'); }
    render();
  }
  if (button.dataset.delete && confirm('Are you sure? This action cannot be undone.')) {      // event_delete.php
    const id = Number(button.dataset.delete);
    db.events = db.events.filter(x => x.id !== id);
    db.mine = db.mine.filter(x => x !== id);
    flash(db, 'success', 'Event deleted.');
    render();
  }
});
document.addEventListener('change', event => { if (event.target.id === 'category') go(event.target.value === '0' ? '/' : '/?category=' + event.target.value); });
document.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.target, db = load(), v = Object.fromEntries(new FormData(form));
  if (form.id === 'profile') { Object.assign(db.profiles[db.role], v); flash(db, 'success', 'Profile saved.'); return render(); }
  if (form.id !== 'event') return;
  const id = Number(form.dataset.id), errors = [];
  const ev = { title: v.title.trim(), description: v.description.trim(), category: Number(v.category), venue: v.venue.trim(), date: v.date, capacity: parseInt(v.capacity, 10) || 0 };
  if (ev.title.length < 3) errors.push('Title must be at least 3 characters.');
  if (!ev.category) errors.push('Please choose a category.');
  if (!ev.venue) errors.push('Please enter a venue.');
  if (!ev.date) errors.push('Please choose a date and time.');
  else if (!id && new Date(ev.date) < new Date()) errors.push('The event date must be in the future.');
  if (ev.capacity < 1) errors.push('Capacity must be at least 1.');
  if (errors.length) { $('#main').innerHTML = eventForm(ev, id, errors); scrollTo(0, 0); return; }
  if (id) Object.assign(db.events.find(x => x.id === id), ev);
  else db.events.push({ ...ev, id: db.next++, organizer: USERS.organizer.id, others: 0 });
  flash(db, 'success', id ? 'Event updated.' : 'Event created successfully!');
  go('/my-events');
});
addEventListener('hashchange', () => render());
render(false);
