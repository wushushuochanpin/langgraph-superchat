const API_BASE = "http://localhost:8000";

const modeButtons = document.querySelectorAll(".mode-btn");
const configFieldsEl = document.getElementById("config-fields");
const runtimeFieldsEl = document.getElementById("runtime-fields");
let schemaCache = null;
let activeMode = "quick";

const iconSvg = `
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="12" cy="12" r="9"></circle>
    <line x1="12" y1="8" x2="12" y2="8"></line>
    <line x1="12" y1="12" x2="12" y2="16"></line>
  </svg>
`;

function buildField(field) {
  const wrapper = document.createElement("div");
  wrapper.className = "field";

  const header = document.createElement("div");
  header.className = "field-header";

  const title = document.createElement("div");
  title.className = "field-title";
  title.textContent = field.label;

  const meta = document.createElement("div");
  meta.className = "field-meta";

  const badge = document.createElement("span");
  badge.className = "badge";
  badge.textContent = field.component;

  const info = document.createElement("span");
  info.className = "info-icon";
  info.innerHTML = iconSvg;
  info.title = field.description;

  if (field.required) {
    const required = document.createElement("span");
    required.className = "badge";
    required.textContent = "必填";
    meta.appendChild(required);
  }

  meta.appendChild(badge);
  meta.appendChild(info);

  header.appendChild(title);
  header.appendChild(meta);

  const description = document.createElement("div");
  description.className = "field-meta";
  description.textContent = field.description;

  wrapper.appendChild(header);
  wrapper.appendChild(description);

  return wrapper;
}

function renderFields(modeKey) {
  if (!schemaCache) {
    return;
  }

  const section = modeKey === "quick" ? schemaCache.quick_mode : schemaCache.advanced_mode;
  configFieldsEl.innerHTML = "";

  const title = document.createElement("div");
  title.className = "field-meta";
  title.textContent = section.description;
  configFieldsEl.appendChild(title);

  section.fields.forEach((field) => {
    configFieldsEl.appendChild(buildField(field));
  });

  runtimeFieldsEl.innerHTML = "";
  const runtimeTitle = document.createElement("div");
  runtimeTitle.className = "field-meta";
  runtimeTitle.textContent = schemaCache.runtime_config.description;
  runtimeFieldsEl.appendChild(runtimeTitle);

  schemaCache.runtime_config.fields.forEach((field) => {
    runtimeFieldsEl.appendChild(buildField(field));
  });
}

async function loadSchema() {
  const response = await fetch(`${API_BASE}/api/schema`);
  schemaCache = await response.json();
  renderFields(activeMode);
}

modeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modeButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");
    activeMode = button.dataset.mode;
    renderFields(activeMode);
  });
});

loadSchema();
