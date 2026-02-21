(function () {
  function wildcardToRegex(pattern) {
    const escaped = pattern.replace(/[.+^${}()|[\]\\]/g, "\\$&");
    const regexStr = escaped.replace(/\*/g, ".*");
    return new RegExp(regexStr, "i");
  }

  chrome.storage.sync.get({ rules: [] }, ({ rules }) => {
    const url = location.href;

    for (const rule of rules) {
      if (!rule.pattern) continue;
      const regex = wildcardToRegex(rule.pattern);
      if (!regex.test(url)) continue;

      const badge = document.createElement("div");
      badge.id = "env-badge-indicator";
      badge.textContent = rule.text || "";
      badge.style.backgroundColor = rule.color || "#e53935";
      const pos = rule.position || "top-left";
      badge.style.top = pos.startsWith("top") ? "0" : "auto";
      badge.style.bottom = pos.startsWith("bottom") ? "0" : "auto";
      badge.style.left = pos.endsWith("left") ? "0" : "auto";
      badge.style.right = pos.endsWith("right") ? "0" : "auto";
      document.documentElement.appendChild(badge);
      break;
    }
  });
})();
