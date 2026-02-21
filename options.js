const tbody = document.getElementById("rules-body");
const status = document.getElementById("status");

const POSITIONS = [
  { value: "top-left", label: "↖" },
  { value: "top-right", label: "↗" },
  { value: "bottom-left", label: "↙" },
  { value: "bottom-right", label: "↘" },
];

const COLORS = [
  { value: "#e53935", label: "赤" },
  { value: "#fb8c00", label: "橙" },
  { value: "#43a047", label: "緑" },
  { value: "#1e88e5", label: "青" },
  { value: "#8e24aa", label: "紫" },
];

function createRow(rule = { pattern: "", text: "", color: COLORS[0].value, position: POSITIONS[0].value }) {
  const tr = document.createElement("tr");
  const swatches = COLORS.map(
    (c) =>
      `<button type="button" class="swatch${c.value === rule.color ? " selected" : ""}" data-color="${c.value}" style="background:${c.value}" title="${c.label}"></button>`,
  ).join("");
  const posBtns = POSITIONS.map(
    (p) =>
      `<button type="button" class="pos-btn${p.value === (rule.position || POSITIONS[0].value) ? " selected" : ""}" data-pos="${p.value}" title="${p.value}">${p.label}</button>`,
  ).join("");
  tr.innerHTML = `
    <td><input type="text" class="pattern" value="${escapeAttr(rule.pattern)}" placeholder="*localhost*"></td>
    <td><input type="text" class="text" value="${escapeAttr(rule.text)}" placeholder="DEV"></td>
    <td><div class="color-swatches">${swatches}</div><input type="hidden" class="color" value="${rule.color}"></td>
    <td><div class="pos-group">${posBtns}</div><input type="hidden" class="position" value="${rule.position || POSITIONS[0].value}"></td>
    <td><button type="button" class="delete-btn">&times;</button></td>
  `;
  tr.querySelectorAll(".swatch").forEach((btn) => {
    btn.addEventListener("click", () => {
      tr.querySelectorAll(".swatch").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      tr.querySelector(".color").value = btn.dataset.color;
    });
  });
  tr.querySelectorAll(".pos-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      tr.querySelectorAll(".pos-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      tr.querySelector(".position").value = btn.dataset.pos;
    });
  });
  tr.querySelector(".delete-btn").addEventListener("click", () => tr.remove());
  tbody.appendChild(tr);
}

function escapeAttr(s) {
  return s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

function collectRules() {
  return [...tbody.querySelectorAll("tr")].map((tr) => ({
    pattern: tr.querySelector(".pattern").value,
    text: tr.querySelector(".text").value,
    color: tr.querySelector(".color").value,
    position: tr.querySelector(".position").value,
  }));
}

document.getElementById("add-btn").addEventListener("click", () => createRow());

document.getElementById("save-btn").addEventListener("click", () => {
  const rules = collectRules();
  chrome.storage.sync.set({ rules }, () => {
    status.textContent = "保存しました";
    setTimeout(() => (status.textContent = ""), 2000);
  });
});

chrome.storage.sync.get({ rules: [] }, ({ rules }) => {
  if (rules.length === 0) {
    createRow();
  } else {
    rules.forEach((r) => createRow(r));
  }
});
