(function () {
  "use strict";

  var icons = {
    menu: "M4 6h16M4 12h16M4 18h16",
    x: "M18 6 6 18M6 6l12 12",
    "arrow-left": "M19 12H5M12 19l-7-7 7-7",
    "arrow-right": "M5 12h14M12 5l7 7-7 7",
    "arrow-down": "M12 5v14M19 12l-7 7-7-7",
    "arrow-up": "M12 19V5M5 12l7-7 7 7",
    calendar: "M8 2v4M16 2v4M3 10h18M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z",
    home: "M3 10.5 12 3l9 7.5V21h-6v-6H9v6H3V10.5z",
    bell: "M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4",
    "chevron-down": "M6 9l6 6 6-6",
    copy: "M8 8h11v11H8V8zM5 16H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h11a1 1 0 0 1 1 1v1",
    plus: "M12 5v14M5 12h14",
    send: "M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z",
    user: "M20 21a8 8 0 0 0-16 0M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z",
    lock: "M7 11V7a5 5 0 0 1 10 0v4M6 11h12v10H6V11z",
    mail: "M4 6h16v12H4V6zM4 7l8 6 8-6",
    "log-out": "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
    more: "M12 12h.01M19 12h.01M5 12h.01",
    "more-vertical": "M12 5h.01M12 12h.01M12 19h.01",
    search: "M21 21l-4.3-4.3M10.8 18a7.2 7.2 0 1 1 0-14.4 7.2 7.2 0 0 1 0 14.4z",
    check: "M20 6 9 17l-5-5",
    alert: "M12 9v4M12 17h.01M10.3 3.9 2.2 18a2 2 0 0 0 1.7 3h16.2a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z",
    settings: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.6-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3h.1a1.7 1.7 0 0 0 1-1.6V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.6h.1a1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9v.1a1.7 1.7 0 0 0 1.6 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"
  };

  function iconSvg(name) {
    var path = icons[name] || icons.alert;
    return '<svg class="ui-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + path + '"></path></svg>';
  }

  function hydrateIcons(root) {
    Array.prototype.forEach.call((root || document).querySelectorAll("[data-ui-icon]"), function (node) {
      node.innerHTML = iconSvg(node.getAttribute("data-ui-icon"));
    });
  }

  function ensureToastRegion() {
    var region = document.querySelector(".ui-toast-region");
    if (!region) {
      region = document.createElement("div");
      region.className = "ui-toast-region";
      region.setAttribute("aria-live", "polite");
      region.setAttribute("aria-atomic", "true");
      document.body.appendChild(region);
    }
    return region;
  }

  function toast(message, options) {
    var opts = options || {};
    var type = opts.type || "info";
    var region = ensureToastRegion();
    var item = document.createElement("div");
    var title = opts.title || defaultToastTitle(type);
    var content = message || opts.content || "";
    var icon = opts.icon || (type === "danger" || type === "warning" ? "alert" : "check");
    item.className = "ui-toast ui-toast-" + type;
    item.innerHTML = '<span class="ui-toast-icon">' + iconSvg(icon) + '</span><div class="ui-toast-body"><p class="ui-toast-title">' + escapeHtml(title) + '</p><p class="ui-toast-content">' + escapeHtml(content) + '</p></div><button class="ui-icon-btn ui-toast-close" data-ui-toast-close aria-label="Fermer">' + iconSvg("x") + "</button>";
    region.appendChild(item);
    if (opts.timeout !== 0) {
      window.setTimeout(function () {
        item.remove();
      }, opts.timeout || 4200);
    }
    return item;
  }

  function defaultToastTitle(type) {
    return {
      danger: "Erreur",
      info: "Information",
      success: "Succes",
      warning: "Attention"
    }[type] || "Notification";
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (char) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[char];
    });
  }

  function openDrawer(id) {
    var drawer = document.getElementById(id);
    var backdrop = document.querySelector('[data-ui-drawer-backdrop="' + id + '"]');
    if (!drawer) return;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    if (backdrop) backdrop.classList.add("is-open");
  }

  function closeDrawer(id) {
    var drawer = document.getElementById(id);
    var backdrop = document.querySelector('[data-ui-drawer-backdrop="' + id + '"]');
    if (!drawer) return;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    if (backdrop) backdrop.classList.remove("is-open");
  }

  function openModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    var focusable = modal.querySelector("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])");
    if (focusable) focusable.focus();
  }

  function closeModal(id) {
    var modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }

  function setLoading(active) {
    var overlay = document.querySelector(".ui-loading-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.className = "ui-loading-overlay";
      overlay.innerHTML = '<span class="ui-loader" aria-label="Chargement"></span>';
      document.body.appendChild(overlay);
    }
    overlay.classList.toggle("is-open", Boolean(active));
  }

  function openLayer(id, selector) {
    var layer = document.getElementById(id);
    if (!layer || !layer.matches(selector)) return;
    layer.classList.add("is-open");
    layer.setAttribute("aria-hidden", "false");
    var focusable = layer.querySelector("button, [href], input, textarea, select");
    if (focusable) focusable.focus();
  }

  function closeLayer(layer) {
    if (!layer) return;
    layer.classList.remove("is-open");
    layer.setAttribute("aria-hidden", "true");
  }

  function closeFloating(except) {
    Array.prototype.forEach.call(document.querySelectorAll(".ui-custom-select.is-open, .ui-menu.is-open"), function (node) {
      if (node !== except) node.classList.remove("is-open");
    });
  }

  function toggleFloating(node) {
    if (!node) return;
    var open = node.classList.contains("is-open");
    closeFloating(node);
    node.classList.toggle("is-open", !open);
  }

  function selectCustomOption(option) {
    var select = option.closest(".ui-custom-select");
    if (!select) return;
    var valueNode = select.querySelector("[data-ui-select-value]");
    var input = select.querySelector("input[type='hidden']");
    var value = option.getAttribute("data-value") || option.textContent.trim();
    Array.prototype.forEach.call(select.querySelectorAll(".ui-custom-option"), function (item) {
      item.setAttribute("aria-selected", String(item === option));
    });
    if (valueNode) valueNode.textContent = option.textContent.trim();
    if (input) input.value = value;
    select.classList.remove("is-open");
  }

  function autoGrow(textarea) {
    textarea.style.height = "auto";
    textarea.style.height = Math.min(textarea.scrollHeight, 132) + "px";
    textarea.style.overflowY = textarea.scrollHeight > 132 ? "auto" : "hidden";
    updateComposerHeight();
  }

  function updateComposerHeight() {
    var wrap = document.querySelector(".ui-composer-wrap");
    if (!wrap) return;
    var height = Math.ceil(wrap.getBoundingClientRect().height);
    document.documentElement.style.setProperty("--ui-composer-h", height + "px");
  }

  function setTheme(theme) {
    var value = theme || "default";
    if (value === "default") {
      document.documentElement.removeAttribute("data-ui-theme");
    } else {
      document.documentElement.setAttribute("data-ui-theme", value);
    }
    try {
      window.localStorage.setItem("mobile-ui-theme", value);
    } catch (error) {
      // Storage can be disabled in embedded browsers.
    }
    Array.prototype.forEach.call(document.querySelectorAll("[data-ui-theme-value]"), function (button) {
      button.setAttribute("aria-pressed", String(button.getAttribute("data-ui-theme-value") === value));
    });
  }

  function initTheme() {
    var stored = "default";
    try {
      stored = window.localStorage.getItem("mobile-ui-theme") || "default";
    } catch (error) {
      stored = "default";
    }
    setTheme(stored);
  }

  function bindEvents() {
    initTheme();
    Array.prototype.forEach.call(document.querySelectorAll("[data-ui-autogrow]"), autoGrow);
    updateComposerHeight();

    document.addEventListener("click", function (event) {
      var drawerOpen = event.target.closest("[data-ui-drawer-open]");
      var drawerClose = event.target.closest("[data-ui-drawer-close]");
      var modalOpen = event.target.closest("[data-ui-modal-open]");
      var modalClose = event.target.closest("[data-ui-modal-close]");
      var toastButton = event.target.closest("[data-ui-toast]");
      var toastClose = event.target.closest("[data-ui-toast-close]");
      var selectToggle = event.target.closest("[data-ui-select-toggle]");
      var selectOption = event.target.closest("[data-ui-select-option]");
      var menuToggle = event.target.closest("[data-ui-menu-toggle]");
      var menuItem = event.target.closest(".ui-menu-item");
      var themeButton = event.target.closest("[data-ui-theme-value]");
      var sheetOpen = event.target.closest("[data-ui-sheet-open]");
      var sheetClose = event.target.closest("[data-ui-sheet-close]");
      var commandOpen = event.target.closest("[data-ui-command-open]");
      var commandClose = event.target.closest("[data-ui-command-close]");
      var busyButton = event.target.closest("[data-ui-busy-button]");
      var dropzone = event.target.closest("[data-ui-dropzone]");

      if (drawerOpen) openDrawer(drawerOpen.getAttribute("data-ui-drawer-open"));
      if (drawerClose) closeDrawer(drawerClose.getAttribute("data-ui-drawer-close"));
      if (modalOpen) openModal(modalOpen.getAttribute("data-ui-modal-open"));
      if (modalClose) closeModal(modalClose.closest(".ui-modal").id);
      if (toastButton) toast(toastButton.getAttribute("data-ui-toast"), { title: toastButton.getAttribute("data-ui-toast-title"), type: toastButton.getAttribute("data-ui-toast-type") || "info" });
      if (toastClose) toastClose.closest(".ui-toast").remove();
      if (selectToggle) toggleFloating(selectToggle.closest(".ui-custom-select"));
      if (selectOption) selectCustomOption(selectOption);
      if (menuToggle) toggleFloating(menuToggle.closest(".ui-menu"));
      if (menuItem) closeFloating();
      if (themeButton) setTheme(themeButton.getAttribute("data-ui-theme-value"));
      if (sheetOpen) openLayer(sheetOpen.getAttribute("data-ui-sheet-open"), ".ui-bottom-sheet");
      if (sheetClose) closeLayer(sheetClose.closest(".ui-bottom-sheet"));
      if (commandOpen) openLayer(commandOpen.getAttribute("data-ui-command-open"), ".ui-command");
      if (commandClose) closeLayer(commandClose.closest(".ui-command"));
      if (busyButton) {
        busyButton.classList.add("is-busy");
        busyButton.setAttribute("aria-busy", "true");
        window.setTimeout(function () {
          busyButton.classList.remove("is-busy");
          busyButton.setAttribute("aria-busy", "false");
        }, 1400);
      }
      if (dropzone) {
        var input = dropzone.querySelector("input[type='file']");
        if (input) input.click();
      }

      if (event.target.classList.contains("ui-modal")) closeModal(event.target.id);
      if (event.target.classList.contains("ui-bottom-sheet")) closeLayer(event.target);
      if (event.target.classList.contains("ui-command")) closeLayer(event.target);
      if (event.target.classList.contains("ui-drawer-backdrop")) closeDrawer(event.target.getAttribute("data-ui-drawer-backdrop"));
      if (!event.target.closest(".ui-custom-select, .ui-menu")) closeFloating();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key !== "Escape") return;
      closeFloating();
      Array.prototype.forEach.call(document.querySelectorAll(".ui-bottom-sheet.is-open, .ui-command.is-open"), closeLayer);
      Array.prototype.forEach.call(document.querySelectorAll(".ui-modal.is-open"), function (modal) {
        closeModal(modal.id);
      });
      Array.prototype.forEach.call(document.querySelectorAll(".ui-drawer.is-open"), function (drawer) {
        closeDrawer(drawer.id);
      });
    });

    document.addEventListener("input", function (event) {
      if (event.target.matches("[data-ui-autogrow]")) autoGrow(event.target);
    });

    window.addEventListener("resize", updateComposerHeight);

    document.addEventListener("dragover", function (event) {
      var zone = event.target.closest("[data-ui-dropzone]");
      if (!zone) return;
      event.preventDefault();
      zone.classList.add("is-dragover");
    });

    document.addEventListener("dragleave", function (event) {
      var zone = event.target.closest("[data-ui-dropzone]");
      if (zone) zone.classList.remove("is-dragover");
    });

    document.addEventListener("drop", function (event) {
      var zone = event.target.closest("[data-ui-dropzone]");
      if (!zone) return;
      event.preventDefault();
      zone.classList.remove("is-dragover");
    });
  }

  window.MobileUI = {
    closeDrawer: closeDrawer,
    closeModal: closeModal,
    hydrateIcons: hydrateIcons,
    iconSvg: iconSvg,
    openDrawer: openDrawer,
    openModal: openModal,
    setLoading: setLoading,
    setTheme: setTheme,
    toast: toast
  };

  document.addEventListener("DOMContentLoaded", function () {
    hydrateIcons(document);
    bindEvents();
  });
})();
