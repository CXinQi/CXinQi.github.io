/* View-only demo: forms say so instead of sending, and the case filters work on the rows in the page. */
(function () {
  var toast = document.createElement("div");
  toast.className = "demo-toast";
  toast.setAttribute("role", "status");
  document.body.append(toast);
  var timer;
  var filters = document.querySelector(".case-table") && document.getElementById("q").form;

  document.addEventListener("submit", function (event) {
    if (event.target === filters) { return; }
    event.preventDefault();
    event.stopImmediatePropagation();
    toast.textContent = "This demo is view only, so nothing was sent or saved.";
    clearTimeout(timer);
    timer = setTimeout(function () { toast.textContent = ""; }, 4000);
  }, true);

  if (!filters) { return; }
  // The real app filters in the database. The address keeps the same form, for example index.html?status=FIXED
  var wanted = new URLSearchParams(location.search);
  var get = function (name) { return (wanted.get(name) || "").trim(); };
  ["q", "status", "bug_type", "author", "date_from", "date_to"].forEach(function (name) { document.getElementById(name).value = get(name); });
  var plain = function (text) { return text.trim().toLowerCase().replace(/_/g, " "); };
  var rows = Array.from(document.querySelectorAll(".case-row")), shown = 0;
  rows.forEach(function (row) {
    var cell = function (n) { return plain(row.cells[n].textContent); };
    var ok = (!get("q") || row.dataset.tests.toLowerCase().includes(get("q").toLowerCase())) &&
      (!get("status") || cell(1) === plain(get("status"))) &&
      (!get("author") || cell(4) === plain(get("author"))) &&
      (!get("bug_type") || cell(5) === plain(get("bug_type"))) &&
      (!get("date_from") || row.dataset.opened >= get("date_from")) &&
      (!get("date_to") || row.dataset.opened <= get("date_to"));
    row.hidden = !ok;
    shown += ok;
  });
  if (["q", "status", "bug_type", "author", "date_from", "date_to"].some(get)) {
    var count = document.querySelector(".Box-header > div");
    count.textContent = "Showing " + shown + " of " + rows.length + " cases. ";
    var clear = document.createElement("a");
    clear.href = "index.html";
    clear.textContent = "Clear";
    count.append(clear);
  }
})();
