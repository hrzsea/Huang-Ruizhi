/* Lightweight progressive enhancement for navigation, multi-tag paper filters, and photo lightbox */
(function () {
  "use strict";

  // 1. Mobile navigation toggle
  var toggle = document.querySelector("[data-nav-toggle]");
  var nav = document.querySelector("[data-site-nav]");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      nav.classList.toggle("is-open", !expanded);
    });
  }

  // 2. Research publication multi-topic filter & search
  var pubContainer = document.querySelector("[data-pub-list]");
  if (pubContainer) {
    var items = Array.prototype.slice.call(pubContainer.querySelectorAll("[data-pub-item]"));
    var buttons = Array.prototype.slice.call(document.querySelectorAll("[data-filter-topic]"));
    var tagButtons = Array.prototype.slice.call(pubContainer.querySelectorAll("[data-tag-jump]"));
    var searchInput = document.querySelector("[data-pub-search]");
    var countEl = document.querySelector("[data-pub-count]");
    var activeTopic = "all";

    function itemHasTopic(item, topic) {
      if (topic === "all") return true;
      var raw = item.getAttribute("data-topics") || item.getAttribute("data-topic") || "";
      return raw.trim().split(/\s+/).indexOf(topic) !== -1;
    }

    // Keep topic counts in sync automatically
    buttons.forEach(function (btn) {
      var topic = btn.getAttribute("data-filter-topic") || "all";
      var count = items.filter(function (item) {
        return itemHasTopic(item, topic);
      }).length;
      var countSpan = btn.querySelector("[data-topic-count]");
      if (countSpan) {
        countSpan.textContent = "(" + count + ")";
      }
    });

    function setActiveTopic(topic) {
      activeTopic = topic || "all";
      buttons.forEach(function (b) {
        var match = (b.getAttribute("data-filter-topic") || "all") === activeTopic;
        b.classList.toggle("is-active", match);
        b.setAttribute("aria-pressed", String(match));
      });
      applyFilter();
    }

    function applyFilter() {
      var q = searchInput ? searchInput.value.trim().toLowerCase() : "";
      var visible = 0;

      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        var matchTopic = itemHasTopic(item, activeTopic);
        var matchQuery = !q || text.indexOf(q) !== -1;
        var show = matchTopic && matchQuery;
        item.hidden = !show;
        if (show) visible += 1;
      });

      if (countEl) {
        countEl.textContent = "Showing " + visible + " of " + items.length + " papers & preprints";
      }
    }

    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        setActiveTopic(btn.getAttribute("data-filter-topic") || "all");
      });
    });

    // Clicking a topic badge on any paper filters by that topic
    tagButtons.forEach(function (tag) {
      tag.addEventListener("click", function () {
        var t = tag.getAttribute("data-tag-jump");
        if (t) {
          setActiveTopic(t);
          var bar = document.querySelector(".filter-bar");
          if (bar && typeof bar.scrollIntoView === "function") {
            bar.scrollIntoView({ behavior: "smooth", block: "nearest" });
          }
        }
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", applyFilter);
    }

    applyFilter();
  }

  // 3. Life gallery lightbox
  var lightbox = document.querySelector("[data-lightbox]");
  if (lightbox) {
    var lbImg = lightbox.querySelector("[data-lightbox-img]");
    var lbCap = lightbox.querySelector("[data-lightbox-caption]");
    var lbClose = lightbox.querySelector("[data-lightbox-close]");
    var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-photo-trigger]"));
    var lastFocused = null;

    function openLightbox(src, alt, caption) {
      lastFocused = document.activeElement;
      lbImg.src = src;
      lbImg.alt = alt;
      lbCap.textContent = caption;
      lightbox.hidden = false;
      document.body.style.overflow = "hidden";
      if (lbClose) lbClose.focus();
    }

    function closeLightbox() {
      lightbox.hidden = true;
      document.body.style.overflow = "";
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    }

    triggers.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var img = btn.querySelector("img");
        if (!img) return;
        openLightbox(
          img.getAttribute("src"),
          img.getAttribute("alt") || "",
          btn.getAttribute("data-caption") || img.getAttribute("alt") || ""
        );
      });
    });

    if (lbClose) {
      lbClose.addEventListener("click", closeLightbox);
    }

    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !lightbox.hidden) {
        closeLightbox();
      }
    });
  }
})();
