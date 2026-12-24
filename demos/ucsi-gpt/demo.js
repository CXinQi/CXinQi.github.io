/* View-only demo: buttons explain what the real portal does instead of doing it. */
(function () {
  var toast = document.createElement("div");
  toast.className = "demo-toast";
  toast.setAttribute("role", "status");
  document.body.append(toast);
  var timer;
  function say(text) { toast.textContent = text; clearTimeout(timer); timer = setTimeout(function () { toast.textContent = ""; }, 6000); }
  document.querySelectorAll("form").forEach(function (form) {
    form.removeAttribute("onsubmit");
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var label = form.querySelector("[type=submit]").textContent;
      say(/UCSIGPT/.test(label) ? "In the full system this opens the AI chat, which runs on the university's own computer. It is not part of this demo."
        : /Analytics/.test(label) ? "In the full system this opens the analytics dashboard with the early-warning model. It is not part of this demo."
        : "This demo is view only, so no user was created.");
    });
  });
  document.querySelectorAll("button[onclick^=stepId], button[onclick^=togglePassword]").forEach(function (b) { b.disabled = true; });
  var confirmDelete = document.getElementById("dc_confirm_link");
  if (confirmDelete) { confirmDelete.addEventListener("click", function (event) { event.preventDefault(); closeDeleteConfirm(); say("This demo is view only, so nobody was deleted."); }); }
})();
