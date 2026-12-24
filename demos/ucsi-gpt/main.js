// ============================================================
// UCSI Portal - Manage Users page interactions
// (ID auto-fill, prefix lock, +/- stepper, password toggle, popups)
// Loaded only on the Manage Users tab, where these elements exist.
// The next-ID values are provided by Flask via window.NEXT_IDS.
// ============================================================

// ----- ID auto-fill + format info -----
// The next available ID for each role, worked out by Python.
var NEXT_IDS = window.NEXT_IDS || {};
// Work out each role's prefix + digit count from those IDs
// (e.g. S000000002 -> prefix 'S', 9 digits ; 1000000002 -> prefix '', 10 digits).
var ID_FORMATS = {};
for (var r in NEXT_IDS) {
    var m = NEXT_IDS[r].match(/^([^0-9]*)([0-9]+)$/);
    if (m) { ID_FORMATS[r] = { prefix: m[1], digits: m[2].length }; }
}

// Remembers the last COMPLETE, valid ID so we can snap back to it if the
// admin backspaces the ID and clicks away without finishing it.
var lastValidId = '';

// When the role changes: drop in the suggested ID and set the required format.
function updateIdFromRole() {
    var role = document.getElementById('cu_role').value;
    var input = document.getElementById('cu_school_id');
    input.value = NEXT_IDS[role] || '';
    var fmt = ID_FORMATS[role];
    if (fmt) {
        // The browser checks this exact format when the form is submitted.
        input.setAttribute('pattern', fmt.prefix + '[0-9]{' + fmt.digits + '}');
        input.title = 'Required format: ' + (fmt.prefix ? "'" + fmt.prefix + "' + " : '') + fmt.digits + ' digits';
    }
    lastValidId = input.value;   // this suggested ID is a valid starting point
}

// Keeps the ID valid while the admin types:
//   - the letter prefix (S / A) is ALWAYS kept, so it cannot be deleted
//   - only digits are allowed after the prefix
//   - the digit count is capped, so the whole ID stays 10 characters max
function enforceIdFormat() {
    var role = document.getElementById('cu_role').value;
    var fmt = ID_FORMATS[role];
    if (!fmt) return;
    var input = document.getElementById('cu_school_id');
    var caret = input.selectionStart;
    var digits = input.value.replace(/[^0-9]/g, '').slice(0, fmt.digits);
    input.value = fmt.prefix + digits;
    // Keep the cursor sensible and never let it sit before the locked prefix.
    var pos = Math.max(fmt.prefix.length, Math.min(caret, input.value.length));
    input.setSelectionRange(pos, pos);
}

// Minus / Plus buttons: step the number up (+1) or down (-1), keeping the format.
function stepId(delta) {
    var role = document.getElementById('cu_role').value;
    var fmt = ID_FORMATS[role];
    if (!fmt) return;
    var input = document.getElementById('cu_school_id');
    var digitsOnly = input.value.replace(/[^0-9]/g, '');
    var num = parseInt(digitsOnly || '0', 10) + delta;
    var max = Math.pow(10, fmt.digits) - 1;
    if (num < 0) num = 0;
    if (num > max) num = max;
    input.value = fmt.prefix + String(num).padStart(fmt.digits, '0');
    lastValidId = input.value;   // the stepper always makes a valid ID
}

// When the ID box loses focus: if the digits were backspaced and left
// incomplete, snap it back to the last complete ID (the one before deletion).
function restoreIdIfIncomplete() {
    var role = document.getElementById('cu_role').value;
    var fmt = ID_FORMATS[role];
    if (!fmt) return;
    var input = document.getElementById('cu_school_id');
    var digits = input.value.replace(/[^0-9]/g, '');
    if (digits.length === fmt.digits) {
        lastValidId = input.value;   // it's complete -> remember it as the latest
    } else {
        input.value = lastValidId;   // it's incomplete -> restore the last good ID
    }
}

// ----- Show / hide the password -----
function togglePassword() {
    var input = document.getElementById('cu_password');
    var eye = document.getElementById('cu_password_eye');
    if (input.type === 'password') {
        input.type = 'text';
        eye.classList.remove('fa-eye');
        eye.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        eye.classList.remove('fa-eye-slash');
        eye.classList.add('fa-eye');
    }
}

// ----- CREATE popup -----
// Runs when the admin submits the form. Shows the popup instead of creating
// right away. (The form's "required" and format checks run first automatically.)
function showCreateConfirm(event) {
    event.preventDefault();  // stop the normal submit
    document.getElementById('cc_name').textContent     = document.getElementById('cu_full_name').value;
    document.getElementById('cc_id').textContent       = document.getElementById('cu_school_id').value;
    document.getElementById('cc_role').textContent     = document.getElementById('cu_role').value;
    document.getElementById('cc_password').textContent = document.getElementById('cu_password').value;
    document.getElementById('createConfirmModal').classList.remove('hidden');
    return false;
}
function closeCreateConfirm() {
    document.getElementById('createConfirmModal').classList.add('hidden');
}

// ----- DELETE popup -----
// Runs when a Delete button is clicked. Fills the popup with that user's details.
function showDeleteConfirm(btn) {
    document.getElementById('dc_name').textContent = btn.dataset.name;
    document.getElementById('dc_id').textContent   = btn.dataset.schoolid;
    document.getElementById('dc_role').textContent = btn.dataset.role;
    document.getElementById('dc_confirm_link').href = '/admin/delete_user/' + btn.dataset.id;
    document.getElementById('deleteConfirmModal').classList.remove('hidden');
}
function closeDeleteConfirm() {
    document.getElementById('deleteConfirmModal').classList.add('hidden');
}

// Fill in the ID once when the page first loads (default role is Student).
updateIdFromRole();
