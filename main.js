import { createDemoBackend } from "./demo-backend.js";

const $ = (id) => document.getElementById(id);

async function createBackend() {
  try {
    const { default: config } = await import("./config.js");
    const { createFirebaseBackend } = await import("./firebase-backend.js");
    return createFirebaseBackend(config);
  } catch {
    return createDemoBackend();
  }
}

const backend = await createBackend();
const DEFAULT_MESSAGE = "We will be back shortly. Please try again later.";
let savedMessage = "";

function showView(name) {
  $("login-view").hidden = name !== "login";
  $("panel-view").hidden = name !== "panel";
}

function showToast(text, isError = false) {
  const toast = $("toast");
  toast.textContent = text;
  toast.dataset.error = String(isError);
  toast.hidden = false;
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => (toast.hidden = true), 3000);
}

function render({ isUnderMaintenance, message }) {
  const toggle = $("status-toggle");
  toggle.checked = isUnderMaintenance;
  toggle.disabled = false;
  $("status-card").dataset.on = String(isUnderMaintenance);
  $("status-title").textContent = isUnderMaintenance ? "Under maintenance" : "Your app is live";
  $("status-text").textContent = isUnderMaintenance
    ? "Users are blocked and see the message below."
    : "Users can use the app normally.";
  $("preview-note").textContent = isUnderMaintenance
    ? "Users see this right now"
    : "Users see this when maintenance is on";

  savedMessage = message;
  if (document.activeElement !== $("message")) $("message").value = message;
  updateDraft();
}

function updateDraft() {
  const draft = $("message").value;
  $("char-count").textContent = `${draft.length} / 500`;
  $("save").disabled = draft.trim() === savedMessage;
  $("phone-message").textContent = draft.trim() || DEFAULT_MESSAGE;
}

async function run(action, successText) {
  try {
    await action();
    showToast(successText);
  } catch (error) {
    showToast(error.code === "PERMISSION_DENIED" ? "Permission denied" : "Update failed", true);
    console.error(error);
  }
}

$("status-toggle").addEventListener("change", (event) => {
  const turnOn = event.target.checked;
  if (!turnOn) return run(() => backend.setStatus(false), "Maintenance is off");
  event.target.checked = false;
  $("confirm").showModal();
});

$("confirm").addEventListener("close", ({ target }) => {
  if (target.returnValue === "confirm") run(() => backend.setStatus(true), "Maintenance is on");
  target.returnValue = "";
});

document.querySelectorAll(".chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    $("message").value = chip.dataset.text;
    updateDraft();
  }),
);

$("message-form").addEventListener("submit", (event) => {
  event.preventDefault();
  run(() => backend.setMessage($("message").value.trim()), "Message saved");
});

$("login-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  $("login-error").hidden = true;
  try {
    await backend.signIn($("email").value, $("password").value);
  } catch {
    $("login-error").hidden = false;
  }
});

$("sign-out").addEventListener("click", () => backend.signOut());

$("demo-banner").hidden = backend.mode !== "demo";

backend.onUser((email) => {
  if (!email) return showView("login");
  $("user-email").textContent = email;
  $("sign-out").hidden = backend.mode === "demo";
  showView("panel");
});

backend.onState(render, () => showToast("Cannot read the database", true));
