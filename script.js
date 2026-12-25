// ---------- Example year ----------
const YEAR = [
  ["Jan", "January", ["Rewrote the onboarding guide for new hires", "Took over the weekly support handover"]],
  ["Feb", "February", ["Fixed the billing error behind most refund requests", "Mentored a new teammate through their first project", "Ran the customer interviews for the pricing change"]],
  ["Mar", "March", ["Delivered the pricing change on schedule"]],
  ["Apr", "April", ["Covered for a colleague on leave", "Cut the monthly report from two days to two hours", "Presented the quarter’s results to the whole company"]],
  ["May", "May", ["Resolved a contract dispute with a key supplier", "Trained the sales team on the new pricing"]],
  ["Jun", "June", ["Led the response to a weekend outage", "Wrote the checklist now used after every outage", "Helped hire two people for the team", "Closed a backlog of old customer requests"]],
  ["Jul", "July", ["Set up the partner pilot"]],
  ["Aug", "August", ["Signed the first three pilot partners", "Reviewed a teammate’s proposal and helped reshape it"]],
  ["Sep", "September", ["Turned pilot feedback into a rollout plan", "Kept the rollout moving while the team was short-staffed", "Documented the partner process"]],
  ["Oct", "October", ["Rolled out the partner programme", "Handled the first partner escalation"]],
  ["Nov", "November", ["Missed the deadline on the annual forecast"]],
  ["Dec", "December", ["Delivered the revised forecast", "Organised the planning day for next year"]],
];
const ACTIONS = [
  "Agree forecast milestones a month earlier",
  "Hand the support handover to a teammate",
  "Lead a larger project with a partner",
];
const REMEMBERED_FROM = 10; // a review from memory only reaches back to November

const chart = document.getElementById("chart");
const detail = document.getElementById("detail");
const count = document.getElementById("count");
const viewSwitch = document.getElementById("view");

function addColumn(shortName, when, items, monthIndex) {
  const column = document.createElement("div");
  column.className = monthIndex === null ? "month next" : "month";
  const blocks = document.createElement("div");
  blocks.className = "blocks";
  for (const what of items) {
    const label = document.createElement("label");
    label.className = "block";
    label.style.setProperty("--delay", `${(monthIndex ?? 12) * 45}ms`);
    const input = document.createElement("input");
    input.type = "radio";
    input.name = "contribution";
    input.dataset.when = when;
    input.dataset.what = what;
    input.dataset.early = monthIndex === null || monthIndex < REMEMBERED_FROM;
    input.setAttribute("aria-label", `${when}: ${what}`);
    label.append(input, document.createElement("i"));
    blocks.append(label);
  }
  const name = document.createElement("div");
  name.className = "month-name";
  name.textContent = shortName;
  // Month name first in the DOM; CSS moves it below the column on wide screens
  column.append(name, blocks);
  chart.append(column);
}

YEAR.forEach(([shortName, when, items], i) => addColumn(shortName, when, items, i));
addColumn("Next", "Suggested action", ACTIONS, null);

const inputs = [...chart.querySelectorAll("input")];
const total = inputs.length - ACTIONS.length;
const remembered = inputs.filter((input) => input.dataset.early === "false").length;

function select(input) {
  input.checked = true;
  document.getElementById("detail-when").textContent = input.dataset.when;
  document.getElementById("detail-what").textContent = input.dataset.what;
}

function setView(view) {
  const fromMemory = view === "memory";
  viewSwitch.querySelector(`[value="${view}"]`).checked = true;
  for (const input of inputs) input.disabled = fromMemory && input.dataset.early === "true";
  // From memory, the recent missed deadline stands out; on the record, so does June
  select(inputs.find((input) => input.dataset.when === (fromMemory ? "November" : "June")));
  count.textContent = fromMemory
    ? `${remembered} of ${total} moments remembered, and no suggested actions.`
    : `All ${total} moments on record, with ${ACTIONS.length} suggested actions for next year.`;
}

chart.addEventListener("change", (event) => select(event.target));
viewSwitch.addEventListener("change", (event) => { touched = true; setView(event.target.value); });

let touched = false;
viewSwitch.hidden = false;
detail.hidden = false;

// Once, when the chart is first seen: start from memory, then fill in the year
if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
  setView("record");
} else {
  setView("memory");
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    setTimeout(() => { if (!touched) setView("record"); }, 1400);
  }, { threshold: 0.35 });
  observer.observe(chart);
}

// ---------- Contact form ----------
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");
const fields = [...form.querySelectorAll("[data-error]")];

function check(field) {
  const valid = field.validity.valid && field.value.trim() !== "";
  field.setAttribute("aria-invalid", String(!valid));
  document.getElementById(`${field.id}-error`).textContent = valid ? "" : field.dataset.error;
  return valid;
}

function report(message, failed) {
  status.textContent = message;
  status.classList.toggle("failed", failed);
}

for (const field of fields) {
  field.addEventListener("input", () => {
    if (field.getAttribute("aria-invalid") === "true") check(field);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  report("", false);
  const invalid = fields.filter((field) => !check(field));
  if (invalid.length) return invalid[0].focus();

  const endpoint = form.dataset.endpoint;
  if (!endpoint) {
    return report("Your message wasn’t sent: this form isn’t connected yet.", true);
  }

  const button = form.querySelector("button");
  button.disabled = true;
  button.textContent = "Sending…";
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { Accept: "application/json" },
      body: new FormData(form),
    });
    if (!response.ok) throw new Error(`Form endpoint returned ${response.status}`);
    form.reset();
    report("Message sent. We’ll reply by email.", false);
  } catch (error) {
    console.error(error);
    report("Your message wasn’t sent. Please try again in a few minutes.", true);
  } finally {
    button.disabled = false;
    button.textContent = "Send message";
  }
});
