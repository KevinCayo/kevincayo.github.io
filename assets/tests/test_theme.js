const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

class Element {
  constructor(name) {
    this.name = name;
    this.children = [];
    this.dataset = {};
    this.listeners = {};
    this.style = {};
    this.attributes = {};
    this.value = "";
    this.innerHTML = "";
  }

  append(...children) {
    children.forEach((child) => {
      child.parentElement = this;
      this.children.push(child);
    });
  }

  addEventListener(name, callback) {
    this.listeners[name] = callback;
  }

  emit(name, event = {}) {
    this.listeners[name](event);
  }

  setAttribute(name, value) {
    this.attributes[name] = value;
  }

  querySelector(selector) {
    const control = this.children.find((child) => child.className === "theme-control");
    if (selector === ".theme-control") return control || null;
    if (!control) return null;
    if (selector === ".theme-control select") {
      return control.children.find((child) => child.name === "select") || null;
    }
    if (selector === ".theme-control .theme-icon") {
      return control.children.find((child) => child.name === "svg") || null;
    }
    return null;
  }
}

function createHarness(savedPreference, systemIsDark) {
  const header = new Element("header");
  const html = new Element("html");
  const documentListeners = {};
  const windowListeners = {};
  const mediaListeners = {};
  const values = new Map(savedPreference ? [["kc-appearance", savedPreference]] : []);
  const colorScheme = {
    matches: systemIsDark,
    addEventListener(name, callback) {
      mediaListeners[name] = callback;
    },
    emit(name) {
      mediaListeners[name]();
    },
  };
  const document = {
    readyState: "loading",
    documentElement: html,
    querySelector(selector) {
      return selector === ".kc-header-inner" ? header : header.querySelector(selector);
    },
    createElement(name) {
      return new Element(name);
    },
    createElementNS(_namespace, name) {
      return new Element(name);
    },
    addEventListener(name, callback) {
      documentListeners[name] = callback;
    },
    emit(name) {
      documentListeners[name]();
    },
  };
  const window = {
    matchMedia: () => colorScheme,
    localStorage: {
      getItem: (key) => values.get(key) ?? null,
      setItem: (key, value) => values.set(key, value),
    },
    addEventListener(name, callback) {
      windowListeners[name] = callback;
    },
    emit(name, event) {
      windowListeners[name](event);
    },
  };
  const context = { document, window, console, Set };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, "../theme.js"), "utf8"), context);
  return { colorScheme, document, header, html, values, window };
}

const system = createHarness(null, true);
assert.equal(system.html.dataset.appearance, "system");
assert.equal(system.html.dataset.theme, "dark");
system.document.emit("DOMContentLoaded");

const selector = system.header.querySelector(".theme-control select");
const icon = system.header.querySelector(".theme-control .theme-icon");
assert.equal(selector.value, "system");
assert.match(icon.innerHTML, /M20\.985 12\.486/);

system.colorScheme.matches = false;
system.colorScheme.emit("change");
assert.equal(system.html.dataset.theme, "light");
assert.match(icon.innerHTML, /circle/);

selector.value = "dark";
selector.emit("change");
assert.equal(system.values.get("kc-appearance"), "dark");
assert.equal(system.html.dataset.theme, "dark");

system.values.set("kc-appearance", "system");
system.window.emit("storage", { key: "kc-appearance", newValue: "system" });
assert.equal(selector.value, "system");
assert.equal(system.html.dataset.theme, "light");

const restored = createHarness(system.values.get("kc-appearance"), true);
assert.equal(restored.html.dataset.appearance, "system");
assert.equal(restored.html.dataset.theme, "dark");
console.log("Theme preference and persistence checks passed.");
