(function () {
  "use strict";

  const storageKey = "kc-appearance";
  const validAppearances = new Set(["light", "dark", "system"]);
  const colorScheme = window.matchMedia("(prefers-color-scheme: dark)");

  function parseAppearance(value) {
    return validAppearances.has(value) ? value : "system";
  }

  function readAppearance() {
    try {
      return parseAppearance(window.localStorage.getItem(storageKey));
    } catch (error) {
      console.error("Unable to read the saved appearance preference.", error);
      return "system";
    }
  }

  let appearance = readAppearance();

  function resolvedTheme() {
    return appearance === "system" ? (colorScheme.matches ? "dark" : "light") : appearance;
  }

  function applyAppearance() {
    const theme = resolvedTheme();
    document.documentElement.dataset.appearance = appearance;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    return theme;
  }

  function iconMarkup(theme) {
    if (theme === "dark") {
      return '<path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.5 6.5 0 0 0 8.268 8.268c.344-.215.825-.003.803.401"/>';
    }
    return '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>';
  }

  function addAppearanceControl() {
    const header = document.querySelector(".kc-header-inner");
    if (!header || header.querySelector(".theme-control")) return;

    const control = document.createElement("label");
    control.className = "theme-control";

    const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    icon.setAttribute("class", "theme-icon");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.7");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");

    const select = document.createElement("select");
    select.setAttribute("aria-label", "Color theme");
    select.title = "Color theme";
    [
      ["light", "Light"],
      ["dark", "Dark"],
      ["system", "System"],
    ].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      select.append(option);
    });
    select.value = appearance;

    function updateControl() {
      icon.innerHTML = iconMarkup(resolvedTheme());
      control.dataset.theme = resolvedTheme();
    }

    select.addEventListener("change", () => {
      appearance = parseAppearance(select.value);
      applyAppearance();
      updateControl();
      try {
        window.localStorage.setItem(storageKey, appearance);
      } catch (error) {
        console.error("Unable to save the appearance preference.", error);
      }
    });

    control.append(icon, select);
    header.append(control);
    updateControl();
  }

  applyAppearance();
  colorScheme.addEventListener("change", () => {
    if (appearance === "system") {
      applyAppearance();
      const select = document.querySelector(".theme-control select");
      if (select) {
        const icon = document.querySelector(".theme-control .theme-icon");
        icon.innerHTML = iconMarkup(resolvedTheme());
        icon.parentElement.dataset.theme = resolvedTheme();
      }
    }
  });

  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey && event.key !== null) return;
    appearance = parseAppearance(event.newValue);
    applyAppearance();
    const select = document.querySelector(".theme-control select");
    if (select) select.value = appearance;
    const icon = document.querySelector(".theme-control .theme-icon");
    if (icon) {
      icon.innerHTML = iconMarkup(resolvedTheme());
      icon.parentElement.dataset.theme = resolvedTheme();
    }
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", addAppearanceControl, { once: true });
  } else {
    addAppearanceControl();
  }
})();
