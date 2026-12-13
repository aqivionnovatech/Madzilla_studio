/* ==========================================================================
   Madzilla3DPrintStudio — interaction layer
   Business data lives here so contact details stay in one place.
   ========================================================================== */

(function () {
  "use strict";

  document.documentElement.classList.add("js");

  var BUSINESS = {
    whatsappNumber: "6283832353360",
    defaultMessage:
      "Halo Madzilla3DPrintStudio, saya ingin berkonsultasi mengenai layanan 3D Printing Filament & Resin."
  };

  /* ---------- WhatsApp links ---------- */
  function buildWhatsAppUrl(message) {
    return (
      "https://wa.me/" +
      BUSINESS.whatsappNumber +
      "?text=" +
      encodeURIComponent(message || BUSINESS.defaultMessage)
    );
  }

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var message = link.getAttribute("data-wa-message") || BUSINESS.defaultMessage;
    link.setAttribute("href", buildWhatsAppUrl(message));
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });

  document.querySelectorAll('a[href="https://wa.me/' + BUSINESS.whatsappNumber + '"]').forEach(function (link) {
    if (!link.hasAttribute("data-wa")) {
      link.setAttribute("href", buildWhatsAppUrl(BUSINESS.defaultMessage));
    }
  });

  /* ---------- Order form ---------- */
  var orderForm = document.getElementById("order-form");
  var orderStatus = document.getElementById("order-status");

  function fieldValue(form, name) {
    var field = form.elements[name];
    if (!field || typeof field.value !== "string") return "";
    return field.value.trim().replace(/\s+/g, " ");
  }

  if (orderForm) {
    orderForm.addEventListener("submit", function (event) {
      event.preventDefault();

      if (typeof orderForm.reportValidity === "function" && !orderForm.reportValidity()) {
        if (orderStatus) {
          orderStatus.classList.add("is-error");
          orderStatus.textContent = "Lengkapi kolom yang wajib diisi.";
        }
        return;
      }

      var name = fieldValue(orderForm, "name");
      var phone = fieldValue(orderForm, "phone");
      var service = fieldValue(orderForm, "service");
      var qty = fieldValue(orderForm, "qty");
      var detail = orderForm.elements.detail ? orderForm.elements.detail.value.trim() : "";

      var lines = [
        "Halo Madzilla3DPrintStudio, saya ingin pesan cetak 3D.",
        "",
        "Nama: " + name,
        "Nomor WhatsApp: " + phone,
        "Jenis cetak: " + service
      ];
      if (qty) lines.push("Jumlah: " + qty);
      lines.push("Detail pesanan: " + detail);

      var url = buildWhatsAppUrl(lines.join("\n"));
      var opened = window.open(url, "_blank", "noopener");

      if (orderStatus) {
        orderStatus.classList.remove("is-error");
        orderStatus.textContent = opened
          ? "WhatsApp dibuka di tab baru. Tekan kirim di WhatsApp untuk menyelesaikan pesanan."
          : "Mengalihkan ke WhatsApp...";
      }

      if (!opened) window.location.href = url;
    });
  }

  /* ---------- Sticky header state ---------- */
  var header = document.getElementById("site-header");

  function onScrollHeader() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  onScrollHeader();
  window.addEventListener("scroll", onScrollHeader, { passive: true });

  /* ---------- Hero image bottom gradient on scroll ---------- */
  var hero = document.getElementById("home");
  var heroTicking = false;

  function updateHeroFade() {
    heroTicking = false;
    if (!hero) return;
    var rect = hero.getBoundingClientRect();
    var distance = Math.max(rect.height * 0.45, 1);
    var progress = Math.min(1, Math.max(0, -rect.top / distance));
    hero.style.setProperty("--hero-fade", progress.toFixed(3));
  }

  function onScrollHero() {
    if (heroTicking) return;
    heroTicking = true;
    window.requestAnimationFrame(updateHeroFade);
  }

  if (hero) {
    updateHeroFade();
    window.addEventListener("scroll", onScrollHero, { passive: true });
    window.addEventListener("resize", onScrollHero);
  }

  /* ---------- Mobile navigation ---------- */
  var menuToggle = document.getElementById("menu-toggle");
  var primaryNav = document.getElementById("primary-nav");

  function setMenu(open) {
    if (!menuToggle || !primaryNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
    primaryNav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  if (menuToggle && primaryNav) {
    menuToggle.addEventListener("click", function () {
      setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    primaryNav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        setMenu(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!primaryNav.classList.contains("is-open")) return;
      if (event.target.closest("#primary-nav") || event.target.closest("#menu-toggle")) return;
      setMenu(false);
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth > 768 && primaryNav.classList.contains("is-open")) {
        setMenu(false);
      }
    });
  }

  /* ---------- Active navigation link ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll("[data-nav]"));
  var navMap = {};

  navLinks.forEach(function (link) {
    var id = link.getAttribute("data-nav");
    var section = document.getElementById(id);
    if (section) navMap[id] = section;
  });

  var navSections = Object.keys(navMap).map(function (id) {
    return { id: id, el: navMap[id] };
  });

  function onScrollActiveNav() {
    var probe = window.scrollY + 140;
    var current = navSections.length ? navSections[0].id : null;

    navSections.forEach(function (item) {
      if (item.el.offsetTop <= probe) current = item.id;
    });

    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      current = navSections[navSections.length - 1].id;
    }

    navLinks.forEach(function (link) {
      var isActive = link.getAttribute("data-nav") === current;
      link.classList.toggle("is-active", isActive);
      if (isActive) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (!hoveredLink) syncIndicator();
  }

  /* ---------- Liquid glass nav indicator + water drops ---------- */
  var navLinksWrap = document.querySelector(".nav-links");
  var navIndicator = document.querySelector(".nav-indicator");
  var hoveredLink = null;
  var lastIndicatorLink = null;
  var indicatorMoveTimer = null;
  var navReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function spawnDroplets(fromLeft, toLeft, width, height) {
    if (!navLinksWrap || navReducedMotion || !window.Element || !Element.prototype.animate) return;
    var wrapHeight = navLinksWrap.clientHeight;
    var movingRight = toLeft >= fromLeft;
    var drops = 6;

    for (var i = 0; i < drops; i++) {
      (function () {
        var size = 5 + Math.random() * 8;
        var left = toLeft + Math.random() * width - size / 2;
        var top = (wrapHeight - size) / 2 + (Math.random() - 0.5) * height * 0.5;
        var drift = (movingRight ? 1 : -1) * (12 + Math.random() * 30);
        var lift = -7 + Math.random() * 16;

        var drop = document.createElement("span");
        drop.className = "nav-drop";
        drop.style.width = size.toFixed(1) + "px";
        drop.style.height = size.toFixed(1) + "px";
        drop.style.left = left.toFixed(1) + "px";
        drop.style.top = top.toFixed(1) + "px";
        navLinksWrap.appendChild(drop);

        var anim = drop.animate(
          [
            { transform: "translate(0px, 0px) scale(0.3)", opacity: 0 },
            {
              transform:
                "translate(" +
                (drift * 0.35).toFixed(1) +
                "px," +
                (lift * 0.4).toFixed(1) +
                "px) scale(1)",
              opacity: 0.95,
              offset: 0.35
            },
            {
              transform:
                "translate(" + drift.toFixed(1) + "px," + (lift + 8).toFixed(1) + "px) scale(1.35)",
              opacity: 0
            }
          ],
          {
            duration: 520 + Math.random() * 320,
            delay: Math.random() * 120,
            easing: "cubic-bezier(0.22, 0.61, 0.36, 1)",
            fill: "forwards"
          }
        );

        function cleanup() {
          if (drop.parentNode) drop.parentNode.removeChild(drop);
        }
        anim.onfinish = cleanup;
        anim.oncancel = cleanup;
      })();
    }
  }

  function moveIndicator(link, animate) {
    if (!navIndicator || !navLinksWrap) return;
    if (!link) {
      navIndicator.classList.remove("is-visible");
      return;
    }
    var wrapRect = navLinksWrap.getBoundingClientRect();
    var rect = link.getBoundingClientRect();
    if (!rect.width) return;

    var prevLeft = parseFloat(navIndicator.style.left) || 0;
    var prevWidth = parseFloat(navIndicator.style.width) || 0;
    var nextLeft = rect.left - wrapRect.left;
    var nextHeight = rect.height - 6;
    var changed = link !== lastIndicatorLink;
    lastIndicatorLink = link;

    navIndicator.style.width = rect.width + "px";
    navIndicator.style.height = nextHeight + "px";
    navIndicator.style.left = nextLeft + "px";
    navIndicator.classList.add("is-visible");

    if (animate && changed && prevWidth && !navReducedMotion) {
      navIndicator.classList.remove("is-moving");
      // force reflow so the wobble animation restarts on every move
      void navIndicator.offsetWidth;
      navIndicator.classList.add("is-moving");
      spawnDroplets(prevLeft, nextLeft, rect.width, nextHeight);

      if (indicatorMoveTimer) window.clearTimeout(indicatorMoveTimer);
      indicatorMoveTimer = window.setTimeout(function () {
        navIndicator.classList.remove("is-moving");
      }, 620);
    }
  }

  function syncIndicator(animate) {
    if (!navIndicator || !navLinksWrap) return;
    if (window.getComputedStyle(navIndicator).display === "none") {
      navIndicator.classList.remove("is-visible");
      return;
    }
    moveIndicator(
      hoveredLink || document.querySelector(".nav-link.is-active"),
      animate === true
    );
  }

  navLinks.forEach(function (link) {
    link.addEventListener("mouseenter", function () {
      hoveredLink = link;
      syncIndicator(true);
    });
    link.addEventListener("focus", function () {
      hoveredLink = link;
      syncIndicator(true);
    });
    link.addEventListener("blur", function () {
      hoveredLink = null;
      syncIndicator();
    });
  });

  if (navLinksWrap) {
    navLinksWrap.addEventListener("mouseleave", function () {
      hoveredLink = null;
      syncIndicator();
    });
  }

  onScrollActiveNav();
  window.addEventListener("scroll", onScrollActiveNav, { passive: true });
  window.addEventListener("resize", onScrollActiveNav);
  window.addEventListener("resize", syncIndicator);

  /* ---------- Reveal on scroll ---------- */
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  } else {
    var observerFired = false;
    var observer = new IntersectionObserver(
      function (entries) {
        observerFired = true;
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.05 }
    );

    revealItems.forEach(function (item) {
      observer.observe(item);
    });

    // Safety net: if the observer never fires at all, show the content anyway.
    window.setTimeout(function () {
      if (observerFired) return;
      revealItems.forEach(function (item) {
        item.classList.add("is-visible");
      });
    }, 4000);
  }

  /* ---------- Portfolio lightbox ---------- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lightboxPrev = document.getElementById("lightbox-prev");
  var lightboxNext = document.getElementById("lightbox-next");
  var lightboxVideo = document.getElementById("lightbox-video");
  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  var currentIndex = 0;

  var gallery = triggers.map(function (trigger) {
    var img = trigger.querySelector("img");
    var videoSrc = trigger.getAttribute("data-video");
    var tag = trigger.querySelector(".tag");
    var label = trigger.querySelector(".portfolio-caption > span:last-child");
    return {
      type: videoSrc ? "video" : "image",
      src: videoSrc || (img ? img.getAttribute("src") : ""),
      poster: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
      caption: videoSrc
        ? trigger.getAttribute("data-title") || (img ? img.getAttribute("alt") : "")
        : (tag ? tag.textContent.trim() : "") +
          (label ? " · " + label.textContent.trim() : "")
    };
  });

  function stopLightboxVideo() {
    if (!lightboxVideo) return;
    lightboxVideo.pause();
    lightboxVideo.removeAttribute("src");
    lightboxVideo.removeAttribute("poster");
    lightboxVideo.load();
  }

  function renderLightbox(index) {
    if (!gallery.length) return;
    currentIndex = (index + gallery.length) % gallery.length;
    var item = gallery[currentIndex];
    var isVideo = item.type === "video" && lightboxVideo;

    lightboxImg.hidden = Boolean(isVideo);
    if (lightboxVideo) lightboxVideo.hidden = !isVideo;
    lightboxCaption.textContent = item.caption;

    if (isVideo) {
      lightboxImg.removeAttribute("src");
      lightboxVideo.setAttribute("src", item.src);
      if (item.poster) lightboxVideo.setAttribute("poster", item.poster);
      var attempt = lightboxVideo.play();
      if (attempt && typeof attempt.catch === "function") attempt.catch(function () {});
    } else {
      stopLightboxVideo();
      lightboxImg.setAttribute("src", item.src);
      lightboxImg.setAttribute("alt", item.alt);
    }
  }

  function openLightbox(index) {
    if (!lightbox || typeof lightbox.showModal !== "function") return;
    renderLightbox(index);
    lightbox.showModal();
    document.body.classList.add("menu-open");
  }

  function closeLightbox() {
    if (!lightbox) return;
    stopLightboxVideo();
    if (lightbox.open) lightbox.close();
    document.body.classList.remove("menu-open");
  }

  if (lightbox) {
    triggers.forEach(function (trigger) {
      trigger.addEventListener("click", function () {
        openLightbox(parseInt(trigger.getAttribute("data-lightbox"), 10) || 0);
      });
    });

    if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);

    if (lightboxPrev) {
      lightboxPrev.addEventListener("click", function () {
        renderLightbox(currentIndex - 1);
      });
    }

    if (lightboxNext) {
      lightboxNext.addEventListener("click", function () {
        renderLightbox(currentIndex + 1);
      });
    }

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) closeLightbox();
    });

    lightbox.addEventListener("keydown", function (event) {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        renderLightbox(currentIndex - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        renderLightbox(currentIndex + 1);
      }
    });

    lightbox.addEventListener("close", function () {
      stopLightboxVideo();
      document.body.classList.remove("menu-open");
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
