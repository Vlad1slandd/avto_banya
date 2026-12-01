(() => {
  const WHATSAPP_NUMBER = "79180962900";

  const SERVICES = {
    wash3: { name: "Трёхфазная мойка", price: 800 },
    engine: { name: "Мойка двигателя", price: 1500 },
    headlights: { name: "Полировка фар", price: 2000 },
    wrap: { name: "Оклейка кузова", price: 5000 },
    tint: { name: "Тонировка стёкол", price: 8000 },
    polish: { name: "Полировка кузова", price: 10000 },
    ceramic: { name: "Керамическое покрытие кузова", price: 10000 }
  };

  const state = {
    selectedServices: new Set(),
    selectedExtras: new Set(),
    bodyType: "Седан / хэтчбек",
    bodyMultiplier: 1,
    note: "",
    displayedTotal: 0,
    targetTotal: 0,
    rafId: 0
  };

  const formatRub = (value) => `${value.toLocaleString("ru-RU")} ₽`;

  const topbarEl = document.getElementById("top");
  const progressEl = document.getElementById("scroll-progress");
  const deck = document.getElementById("services-deck");
  const dotsContainer = document.getElementById("services-dots");
  const prevBtn = document.getElementById("services-prev");
  const nextBtn = document.getElementById("services-next");

  const cardEls = Array.from(document.querySelectorAll(".service-card"));
  const cardToggleEls = Array.from(document.querySelectorAll("[data-toggle-service]"));
  const calcServiceChips = Array.from(document.querySelectorAll("[data-calc-service]"));
  const calcExtraChips = Array.from(document.querySelectorAll("[data-calc-extra]"));
  const bodyTypeButtons = Array.from(document.querySelectorAll("[data-body-type]"));
  const noteInput = document.getElementById("calc-note");
  const consentCheckbox = document.getElementById("consent-checkbox");
  const consentError = document.getElementById("consent-error");
  const resetBtn = document.getElementById("calc-reset");
  const totalEl = document.getElementById("calc-total");
  const summaryEl = document.getElementById("calc-selection-summary");
  const waSubmitEl = document.getElementById("calc-wa-submit");

  // Scroll progress bar (GPU scaleX only) + header backdrop on scroll
  const updateScrollProgress = () => {
    if (topbarEl) {
      topbarEl.classList.toggle("is-scrolled", window.scrollY > 36);
    }
    if (!progressEl) return;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    progressEl.style.transform = `scaleX(${ratio})`;
  };
  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Pointer-tracking border illumination on service cards
  cardEls.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // Carousel dots & navigation
  if (dotsContainer && cardEls.length > 0) {
    cardEls.forEach((_, idx) => {
      const dot = document.createElement("span");
      dot.className = idx === 0 ? "carousel-dot is-active" : "carousel-dot";
      dotsContainer.appendChild(dot);
    });
  }

  const updateActiveDot = () => {
    if (!deck || !dotsContainer) return;
    const dots = Array.from(dotsContainer.children);
    const deckLeft = deck.getBoundingClientRect().left;
    let closestIdx = 0;
    let closestDist = Infinity;

    cardEls.forEach((card, idx) => {
      const dist = Math.abs(card.getBoundingClientRect().left - deckLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    dots.forEach((dot, idx) => {
      dot.classList.toggle("is-active", idx === closestIdx);
    });
  };

  if (deck) {
    deck.addEventListener("scroll", updateActiveDot, { passive: true });
    const scrollStep = () => Math.max(260, Math.round(deck.clientWidth * 0.72));
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        deck.scrollBy({ left: -scrollStep(), behavior: "smooth" });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        deck.scrollBy({ left: scrollStep(), behavior: "smooth" });
      });
    }
  }

  const calculateTargetTotal = () => {
    const baseSum = Array.from(state.selectedServices).reduce(
      (sum, id) => sum + (SERVICES[id]?.price ?? 0),
      0
    );
    if (baseSum === 0) return 0;
    return Math.round((baseSum * state.bodyMultiplier) / 50) * 50;
  };

  const animateTotal = (toValue) => {
    if (!totalEl) return;
    if (state.rafId) {
      window.cancelAnimationFrame(state.rafId);
      state.rafId = 0;
    }

    const fromValue = state.displayedTotal;
    if (fromValue === toValue) {
      totalEl.textContent = `ОТ ${formatRub(toValue)}`;
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      state.displayedTotal = toValue;
      totalEl.textContent = `ОТ ${formatRub(toValue)}`;
      return;
    }

    const duration = 420;
    const startTime = performance.now();
    totalEl.classList.add("is-updated");

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(fromValue + (toValue - fromValue) * eased);
      state.displayedTotal = current;
      totalEl.textContent = `ОТ ${formatRub(current)}`;

      if (progress < 1) {
        state.rafId = window.requestAnimationFrame(step);
      } else {
        state.displayedTotal = toValue;
        totalEl.textContent = `ОТ ${formatRub(toValue)}`;
        totalEl.classList.remove("is-updated");
        state.rafId = 0;
      }
    };

    state.rafId = window.requestAnimationFrame(step);
  };

  const buildWhatsAppUrl = () => {
    const lines = ["Здравствуйте! Расчёт стоимости на сайте АвтоБаня · PAV Deteiling:"];
    const total = calculateTargetTotal();

    if (state.selectedServices.size > 0) {
      lines.push("Основные услуги:");
      state.selectedServices.forEach((id) => {
        const item = SERVICES[id];
        if (item) lines.push(`• ${item.name} — от ${formatRub(item.price)}`);
      });
    }

    if (state.selectedExtras.size > 0) {
      lines.push("Дополнительно:");
      state.selectedExtras.forEach((name) => {
        lines.push(`• ${name} (уточнить стоимость)`);
      });
    }

    if (state.selectedServices.size === 0 && state.selectedExtras.size === 0) {
      lines.push("• Нужна консультация и подбор услуг");
    }

    lines.push(`Тип кузова: ${state.bodyType}`);
    if (total > 0) {
      const suffix = state.selectedExtras.size > 0 ? " + доп. услуги по согласованию" : "";
      lines.push(`Ориентир: от ${formatRub(total)}${suffix}`);
    }

    const cleanNote = state.note.trim();
    if (cleanNote) {
      lines.push(`Комментарий: ${cleanNote}`);
    }

    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
  };

  const syncCalculatorUI = () => {
    const total = calculateTargetTotal();

    cardEls.forEach((card) => {
      const id = card.dataset.serviceId;
      card.classList.toggle("is-selected", state.selectedServices.has(id));
    });

    cardToggleEls.forEach((btn) => {
      const id = btn.dataset.toggleService;
      const active = state.selectedServices.has(id);
      btn.setAttribute("aria-pressed", String(active));
      const label = btn.querySelector(".toggle-label");
      if (label) {
        label.textContent = active ? "В РАСЧЁТЕ" : "ДОБАВИТЬ В РАСЧЁТ";
      }
    });

    calcServiceChips.forEach((chip) => {
      const id = chip.dataset.calcService;
      chip.setAttribute("aria-pressed", String(state.selectedServices.has(id)));
    });

    calcExtraChips.forEach((chip) => {
      const name = chip.dataset.calcExtra;
      chip.setAttribute("aria-pressed", String(state.selectedExtras.has(name)));
    });

    const coreCount = state.selectedServices.size;
    const extraCount = state.selectedExtras.size;
    const hasAny = coreCount > 0 || extraCount > 0;

    if (resetBtn) {
      resetBtn.hidden = !hasAny && !state.note.trim();
    }

    if (total !== state.targetTotal || (total === 0 && state.displayedTotal !== 0)) {
      state.targetTotal = total;
      animateTotal(total);
    }

    if (summaryEl) {
      if (!hasAny) {
        summaryEl.textContent = "Выберите услуги выше или сразу напишите мастеру";
      } else {
        const parts = [];
        if (coreCount > 0) parts.push(`услуг: ${coreCount}`);
        if (extraCount > 0) parts.push(`доп. опций: ${extraCount} (уточнит мастер)`);
        const multNote =
          coreCount > 0 && state.bodyMultiplier > 1
            ? ` · ${state.bodyType.split(" ")[0]} (+${Math.round((state.bodyMultiplier - 1) * 100)}%)`
            : "";
        summaryEl.textContent = `Выбрано — ${parts.join(", ")}${multNote}`;
      }
    }

    if (waSubmitEl) {
      waSubmitEl.href = buildWhatsAppUrl();
    }
  };

  const toggleService = (id) => {
    if (!SERVICES[id]) return;
    if (state.selectedServices.has(id)) {
      state.selectedServices.delete(id);
    } else {
      state.selectedServices.add(id);
    }
    syncCalculatorUI();
  };

  cardToggleEls.forEach((btn) => {
    btn.addEventListener("click", () => toggleService(btn.dataset.toggleService));
  });

  calcServiceChips.forEach((chip) => {
    chip.addEventListener("click", () => toggleService(chip.dataset.calcService));
  });

  calcExtraChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const name = chip.dataset.calcExtra;
      if (state.selectedExtras.has(name)) {
        state.selectedExtras.delete(name);
      } else {
        state.selectedExtras.add(name);
      }
      syncCalculatorUI();
    });
  });

  bodyTypeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.bodyType = btn.dataset.bodyType || "Седан / хэтчбек";
      state.bodyMultiplier = Number(btn.dataset.bodyMult) || 1;
      bodyTypeButtons.forEach((other) => {
        const isCurrent = other === btn;
        other.classList.toggle("is-active", isCurrent);
        other.setAttribute("aria-checked", String(isCurrent));
      });
      syncCalculatorUI();
    });
  });

  if (noteInput) {
    noteInput.addEventListener("input", () => {
      state.note = noteInput.value;
      syncCalculatorUI();
    });
  }

  const syncConsentState = () => {
    const agreed = Boolean(consentCheckbox && consentCheckbox.checked);
    if (waSubmitEl) {
      waSubmitEl.classList.toggle("is-disabled", !agreed);
      waSubmitEl.setAttribute("aria-disabled", String(!agreed));
    }
    if (agreed && consentError) {
      consentError.hidden = true;
    }
  };

  if (consentCheckbox) {
    consentCheckbox.addEventListener("change", syncConsentState);
    syncConsentState();
  }

  if (waSubmitEl) {
    waSubmitEl.addEventListener("click", (event) => {
      if (consentCheckbox && !consentCheckbox.checked) {
        event.preventDefault();
        if (consentError) consentError.hidden = false;
        consentCheckbox.focus();
      }
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.selectedServices.clear();
      state.selectedExtras.clear();
      state.note = "";
      if (noteInput) noteInput.value = "";
      syncCalculatorUI();
    });
  }

  // Copy coordinates
  const copyCoordsBtn = document.getElementById("copy-coords");
  const coordsStatus = document.getElementById("coords-status");
  if (copyCoordsBtn && coordsStatus) {
    copyCoordsBtn.addEventListener("click", async () => {
      const coords = copyCoordsBtn.dataset.coords || "44.854236, 38.661281";
      try {
        await navigator.clipboard.writeText(coords);
        coordsStatus.textContent = "СКОПИРОВАНО";
      } catch {
        coordsStatus.textContent = coords;
      }
      window.setTimeout(() => {
        coordsStatus.textContent = "КОПИРОВАТЬ";
      }, 2200);
    });
  }

  // 3 accessible 152-ФЗ + Cookie tabs inside legal modal
  const legalModal = document.getElementById("legal-modal");
  const legalModalClose = document.getElementById("legal-modal-close");
  const legalModalOk = document.getElementById("legal-modal-ok");
  const legalTabs = Array.from(document.querySelectorAll(".legal-tab"));
  const legalPanels = Array.from(document.querySelectorAll(".legal-panel"));
  let lastLegalTrigger = null;

  const activateLegalTab = (tab) => {
    if (!tab) return;
    const targetId = tab.getAttribute("aria-controls");
    legalTabs.forEach((btn) => {
      const selected = btn === tab;
      btn.classList.toggle("is-active", selected);
      btn.setAttribute("aria-selected", String(selected));
      btn.tabIndex = selected ? 0 : -1;
    });
    legalPanels.forEach((panel) => {
      panel.hidden = panel.id !== targetId;
    });
  };

  const openLegalModal = (tabId, trigger) => {
    if (!legalModal) return;
    lastLegalTrigger = trigger || null;
    const targetTab = document.getElementById(tabId) || legalTabs[0];
    activateLegalTab(targetTab);
    legalModal.hidden = false;
    if (legalModalClose) legalModalClose.focus();
  };

  const closeLegalModal = () => {
    if (!legalModal) return;
    legalModal.hidden = true;
    if (lastLegalTrigger) lastLegalTrigger.focus();
  };

  document.querySelectorAll("[data-open-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openLegalModal(btn.dataset.openLegal || "tab-policy", btn);
    });
  });

  if (legalModalClose) legalModalClose.addEventListener("click", closeLegalModal);
  if (legalModalOk) legalModalOk.addEventListener("click", closeLegalModal);
  if (legalModal) {
    legalModal.addEventListener("click", (e) => {
      if (e.target === legalModal) closeLegalModal();
    });
  }

  legalTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activateLegalTab(tab));
    tab.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const nextIndex =
        event.key === "ArrowRight"
          ? (index + 1) % legalTabs.length
          : (index - 1 + legalTabs.length) % legalTabs.length;
      legalTabs[nextIndex].focus();
      activateLegalTab(legalTabs[nextIndex]);
    });
  });

  // Persistent Cookie Banner (shows after 1.2s if not accepted, never reappears after reload)
  const COOKIE_KEY = "cookie_consent_accepted";
  const cookieBanner = document.getElementById("cookie-banner");
  const cookieAccept = document.getElementById("cookie-accept");

  const hasCookieConsent = () => {
    try {
      if (window.localStorage && localStorage.getItem(COOKIE_KEY)) {
        return true;
      }
    } catch {
      // Ignore storage access errors
    }
    return document.cookie.split(";").some((c) => c.trim().startsWith(`${COOKIE_KEY}=`));
  };

  const saveCookieConsent = () => {
    try {
      if (window.localStorage) {
        localStorage.setItem(COOKIE_KEY, "true");
      }
    } catch {
      // Ignore storage access errors
    }
    document.cookie = `${COOKIE_KEY}=true; max-age=31536000; path=/; SameSite=Lax`;
    if (cookieBanner) cookieBanner.hidden = true;
  };

  if (cookieBanner && !hasCookieConsent()) {
    window.setTimeout(() => {
      cookieBanner.hidden = false;
    }, 1200);
  }
  if (cookieAccept) {
    cookieAccept.addEventListener("click", saveCookieConsent);
  }

  // Lightbox for real studio photos
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");
  let lastTrigger = null;

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.hidden = true;
    if (lastTrigger) lastTrigger.focus();
  };

  document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lastTrigger = trigger;
      lightboxImg.src = trigger.dataset.lightbox || "";
      lightboxImg.alt = trigger.dataset.caption || "";
      lightboxCaption.textContent = trigger.dataset.caption || "";
      lightbox.hidden = false;
      if (lightboxClose) lightboxClose.focus();
    });
  });

  if (lightboxClose) {
    lightboxClose.addEventListener("click", closeLightbox);
  }
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      if (legalModal && !legalModal.hidden) closeLegalModal();
    }
  });

  syncCalculatorUI();
})();
