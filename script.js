(() => {
  "use strict";

  const TIERS = {
    starter: { fee: 2500, uplift: 0.22, name: { en: "Growth Starter", ru: "Growth Starter" } },
    scale: { fee: 4800, uplift: 0.38, name: { en: "Scale Performance", ru: "Scale Performance" } },
    enterprise: { fee: 8500, uplift: 0.55, name: { en: "Full-Funnel Enterprise", ru: "Full-Funnel Enterprise" } }
  };
  const ADDONS = {
    tracking: { price: 600, frequency: "once", label: { en: "Custom Conversion Tracking & Server-Side GTM", ru: "Настройка отслеживания конверсий и Server-Side GTM" } },
    testing: { price: 900, frequency: "monthly", label: { en: "A/B Testing & Funnel Audit", ru: "A/B-тестирование и аудит воронки" } },
    crm: { price: 750, frequency: "monthly", label: { en: "CRM & Automated Lead Routing", ru: "CRM и автоматическая маршрутизация лидов" } }
  };
  const I18N = {
    en: {
      liveModel:"Live Financial Model", copyLink:"Copy Shareable Link", downloadPng:"Download PNG Summary",
      workspaceLabel:"PLANNING WORKSPACE / 2026", pageTitle:"Marketing investment, modelled clearly.", pageSubtitle:"Build an agency estimate around your media budget, conversion baseline and customer value.",
      assumption:"Illustrative model: assumes a $5 average cost per click and one conversion per acquired customer. Actual results vary.",
      stepOne:"01 / INPUTS", configurePlan:"Configure your plan", serviceTier:"Service tier",
      starterName:"Growth Starter", starterDesc:"Paid Search & Landing Page Optimization", scaleName:"Scale Performance", scaleDesc:"Multi-Channel Ads + CRO + Analytics", enterpriseName:"Full-Funnel Enterprise", enterpriseDesc:"Dedicated Growth Team + Custom Attribution", popular:"POPULAR",
      adSpend:"Monthly ad spend", conversionRate:"Current conversion rate", customerLtv:"Average customer LTV", ltvHint:"Lifetime value of one acquired customer",
      addOns:"Add-on modules", trackingName:"Custom Conversion Tracking & Server-Side GTM", testingName:"A/B Testing & Funnel Audit", crmName:"CRM & Automated Lead Routing", oneTime:"One-time implementation", monthly:"Monthly", perMonth:"/mo",
      stepTwo:"02 / FORECAST", financialOutlook:"Financial outlook", live:"LIVE", projectedRevenue:"Projected monthly revenue", vsBaseline:"vs. baseline", netRoi:"Estimated net ROI", returnMultiple:"return multiple", monthlyInvestment:"Total monthly investment", mediaAndFees:"Media + recurring fees",
      sixMonthProjection:"6-month cumulative projection", revenueComparison:"Revenue comparison, cumulative", baseline:"Current baseline", withNorthstar:"With Northstar", modelNote:"Projection holds monthly spend and conversion assumptions constant. Figures are estimates, not a performance guarantee.",
      stepThree:"03 / ESTIMATE", costBreakdown:"Cost breakdown", lineItem:"LINE ITEM", billing:"BILLING", subtotal:"SUBTOTAL", monthlyTotal:"Monthly total", oneTimeTotal:"One-time total", lockQuote:"Lock In This Quote", privacyNote:"Your estimate stays in this browser. No payment or booking is made.",
      retainer:"Agency retainer", adBudget:"Paid media budget", toastCopied:"Link copied to clipboard", toastCopyFail:"Could not copy link. Please copy the URL from your browser.",
      monthlyBill:"Monthly", oneTimeBill:"One-time", emptyCosts:"No additional modules selected",
      quoteRequest:"QUOTE REQUEST", lockYourEstimate:"Lock in your estimate", modalDescription:"Share your business details to prepare the next step. This demo stores nothing and does not send your information.",
      workEmail:"Work email", companyWebsite:"Company website", estimatedMonthly:"Estimated monthly investment", submitQuote:"Confirm estimate",
      estimateReady:"ESTIMATE READY", thanksTitle:"Your estimate is prepared.", thanksCopy:"This is a local demo confirmation. Your details have not been transmitted or stored.", backToCalculator:"Back to calculator",
      footerNote:"Planning estimates only · All figures in USD", chartMonth:"Month", chartBaseline:"Baseline", chartProjected:"Northstar",
      pngTitle:"NORTHSTAR GROWTH", pngSubtitle:"ROI & RETAINER ESTIMATE", pngTier:"SELECTED SERVICE TIER", pngSpend:"MONTHLY AD SPEND", pngRevenue:"PROJECTED MONTHLY REVENUE", pngRoi:"ESTIMATED NET ROI", pngInvestment:"MONTHLY INVESTMENT", pngCosts:"MONTHLY COST BREAKDOWN", pngDate:"PREPARED", pngDisclaimer:"Illustrative planning estimate. Actual performance will vary."
    },
    ru: {
      liveModel:"Финансовая модель в реальном времени", copyLink:"Скопировать ссылку", downloadPng:"Скачать PNG-отчёт",
      workspaceLabel:"РАБОЧЕЕ ПРОСТРАНСТВО / 2026", pageTitle:"Планирование маркетинговых инвестиций.", pageSubtitle:"Рассчитайте стоимость услуг агентства с учётом рекламного бюджета, конверсии и ценности клиента.",
      assumption:"Примерная модель: средняя цена клика — $5, одна конверсия соответствует одному привлечённому клиенту. Фактические результаты могут отличаться.",
      stepOne:"01 / ПАРАМЕТРЫ", configurePlan:"Настройте план", serviceTier:"Тариф обслуживания",
      starterName:"Growth Starter", starterDesc:"Контекстная реклама и оптимизация посадочных страниц", scaleName:"Scale Performance", scaleDesc:"Мультиканальная реклама, CRO и аналитика", enterpriseName:"Full-Funnel Enterprise", enterpriseDesc:"Выделенная команда роста и сквозная аналитика", popular:"ПОПУЛЯРНЫЙ",
      adSpend:"Рекламный бюджет в месяц", conversionRate:"Текущая конверсия", customerLtv:"Средняя LTV клиента", ltvHint:"Пожизненная ценность одного привлечённого клиента",
      addOns:"Дополнительные модули", trackingName:"Настройка отслеживания конверсий и Server-Side GTM", testingName:"A/B-тестирование и аудит воронки", crmName:"CRM и автоматическая маршрутизация лидов", oneTime:"Разовая настройка", monthly:"Ежемесячно", perMonth:"/мес.",
      stepTwo:"02 / ПРОГНОЗ", financialOutlook:"Финансовый прогноз", live:"LIVE", projectedRevenue:"Прогноз выручки в месяц", vsBaseline:"к базовому уровню", netRoi:"Расчётный ROI", returnMultiple:"коэффициент возврата", monthlyInvestment:"Общие вложения в месяц", mediaAndFees:"Реклама и регулярные платежи",
      sixMonthProjection:"Накопительный прогноз на 6 месяцев", revenueComparison:"Сравнение совокупной выручки", baseline:"Текущий уровень", withNorthstar:"С Northstar", modelNote:"Прогноз сохраняет месячный бюджет и конверсию постоянными. Это оценка, а не гарантия результата.",
      stepThree:"03 / СМЕТА", costBreakdown:"Структура расходов", lineItem:"СТАТЬЯ РАСХОДОВ", billing:"ПЕРИОД", subtotal:"СУММА", monthlyTotal:"Итого в месяц", oneTimeTotal:"Разовые платежи", lockQuote:"Зафиксировать расчёт", privacyNote:"Расчёт остаётся в этом браузере. Оплата или заказ не оформляются.",
      retainer:"Абонентская плата агентства", adBudget:"Рекламный бюджет", toastCopied:"Ссылка скопирована", toastCopyFail:"Не удалось скопировать ссылку. Скопируйте URL из адресной строки.",
      monthlyBill:"Ежемесячно", oneTimeBill:"Разово", emptyCosts:"Дополнительные модули не выбраны",
      quoteRequest:"ЗАПРОС РАСЧЁТА", lockYourEstimate:"Зафиксировать расчёт", modalDescription:"Укажите данные компании для следующего шага. Демо-версия не сохраняет и не отправляет введённую информацию.",
      workEmail:"Рабочая почта", companyWebsite:"Сайт компании", estimatedMonthly:"Расчётные вложения в месяц", submitQuote:"Подтвердить расчёт",
      estimateReady:"РАСЧЁТ ГОТОВ", thanksTitle:"Расчёт подготовлен.", thanksCopy:"Это демонстрационное подтверждение. Ваши данные не отправлялись и не сохранялись.", backToCalculator:"Вернуться к калькулятору",
      footerNote:"Предварительная оценка · Все суммы в USD", chartMonth:"Месяц", chartBaseline:"Базовый уровень", chartProjected:"Northstar",
      pngTitle:"NORTHSTAR GROWTH", pngSubtitle:"РАСЧЁТ ROI И СТОИМОСТИ УСЛУГ", pngTier:"ВЫБРАННЫЙ ТАРИФ", pngSpend:"РЕКЛАМНЫЙ БЮДЖЕТ В МЕСЯЦ", pngRevenue:"ПРОГНОЗ ВЫРУЧКИ В МЕСЯЦ", pngRoi:"РАСЧЁТНЫЙ ROI", pngInvestment:"ВЛОЖЕНИЯ В МЕСЯЦ", pngCosts:"ЕЖЕМЕСЯЧНЫЕ РАСХОДЫ", pngDate:"ДАТА РАСЧЁТА", pngDisclaimer:"Предварительная оценка. Фактические результаты могут отличаться."
    }
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const state = { tier: "scale", spend: 25000, cr: 2.4, ltv: 1200, addons: { tracking: false, testing: false, crm: false }, lang: "en" };
  let toastTimer;
  let lastFocusedElement = null;

  const money = (value, compact = false) => new Intl.NumberFormat(state.lang === "ru" ? "ru-RU" : "en-US", {
    style: "currency", currency: "USD", maximumFractionDigits: 0, notation: compact ? "compact" : "standard"
  }).format(Number.isFinite(value) ? value : 0);
  const percent = value => new Intl.NumberFormat(state.lang === "ru" ? "ru-RU" : "en-US", { maximumFractionDigits: 0 }).format(value) + "%";
  const t = key => I18N[state.lang][key] || I18N.en[key] || key;

  function calculate() {
    const tier = TIERS[state.tier];
    const monthlyAddons = (state.addons.testing ? ADDONS.testing.price : 0) + (state.addons.crm ? ADDONS.crm.price : 0);
    const oneTime = state.addons.tracking ? ADDONS.tracking.price : 0;
    const monthlyInvestment = tier.fee + state.spend + monthlyAddons;
    const baselineCustomers = (state.spend / 5) * (state.cr / 100);
    const baselineRevenue = baselineCustomers * state.ltv;
    const projectedCustomers = baselineCustomers * (1 + tier.uplift);
    const projectedRevenue = projectedCustomers * state.ltv;
    const netProfit = projectedRevenue - monthlyInvestment;
    const netRoi = monthlyInvestment > 0 ? (netProfit / monthlyInvestment) * 100 : 0;
    const multiple = monthlyInvestment > 0 ? projectedRevenue / monthlyInvestment : 0;
    return { tier, monthlyAddons, oneTime, monthlyInvestment, baselineCustomers, baselineRevenue, projectedCustomers, projectedRevenue, netProfit, netRoi, multiple };
  }

  function applyTranslations() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
    $$(".language-button").forEach(button => {
      const active = button.dataset.lang === state.lang;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    render();
  }

  function render() {
    const result = calculate();
    $("#spend-value").textContent = money(state.spend);
    $("#conversion-value").textContent = state.cr.toFixed(1) + "%";
    $("#ltv-value").textContent = money(state.ltv);
    $("#projected-revenue").textContent = money(result.projectedRevenue, true);
    $("#revenue-lift").innerHTML = "+" + Math.round(result.tier.uplift * 100) + "% <span>" + t("vsBaseline") + "</span>";
    $("#net-roi").textContent = percent(Math.round(result.netRoi));
    $("#roi-multiple").innerHTML = result.multiple.toFixed(1) + "x <span>" + t("returnMultiple") + "</span>";
    $("#monthly-investment").textContent = money(result.monthlyInvestment, true);
    $("#monthly-total").textContent = money(result.monthlyInvestment);
    $("#one-time-total").textContent = money(result.oneTime);
    $("#modal-total").textContent = money(result.monthlyInvestment);
    renderCosts(result);
    updateUrl();
    drawProjection(result);
    $$(".tier-card").forEach(card => {
      const selected = $("input", card).value === state.tier;
      card.classList.toggle("is-selected", selected);
      $("input", card).checked = selected;
    });
    $$('input[name="tracking"], input[name="testing"], input[name="crm"]').forEach(input => { input.checked = state.addons[input.value]; });
  }

  function renderCosts(result) {
    const rows = [
      { name: t("retainer"), frequency: t("monthlyBill"), amount: result.tier.fee },
      { name: t("adBudget"), frequency: t("monthlyBill"), amount: state.spend }
    ];
    Object.entries(ADDONS).forEach(([key, addon]) => {
      if (!state.addons[key]) return;
      rows.push({ name: addon.label[state.lang], frequency: addon.frequency === "once" ? t("oneTimeBill") : t("monthlyBill"), amount: addon.price });
    });
    $("#cost-rows").innerHTML = rows.map(row => `<tr><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.frequency)}</td><td class="amount-cell">${money(row.amount)}</td></tr>`).join("");
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
  }

  function updateUrl() {
    const url = new URL(window.location.href);
    const params = url.searchParams;
    params.set("tier", state.tier);
    params.set("spend", String(state.spend));
    params.set("cr", state.cr.toFixed(1));
    params.set("ltv", String(state.ltv));
    Object.keys(ADDONS).forEach(key => state.addons[key] ? params.set(key, "1") : params.delete(key));
    if (state.lang !== "en") params.set("lang", state.lang); else params.delete("lang");
    history.replaceState(null, "", url.pathname + url.search + url.hash);
  }

  function restoreUrlState() {
    const params = new URLSearchParams(window.location.search);
    if (TIERS[params.get("tier")]) state.tier = params.get("tier");
    const spend = Number(params.get("spend"));
    const cr = Number(params.get("cr"));
    const ltv = Number(params.get("ltv"));
    if (Number.isFinite(spend) && params.has("spend")) state.spend = clampStep(spend, 5000, 100000, 1000);
    if (Number.isFinite(cr) && params.has("cr")) state.cr = Math.round(Math.min(8, Math.max(.5, cr)) * 10) / 10;
    if (Number.isFinite(ltv) && params.has("ltv")) state.ltv = clampStep(ltv, 200, 5000, 50);
    Object.keys(ADDONS).forEach(key => { state.addons[key] = params.get(key) === "1"; });
    if (["en", "ru"].includes(params.get("lang"))) state.lang = params.get("lang");
  }

  function clampStep(value, min, max, step) {
    return Math.min(max, Math.max(min, min + Math.round((value - min) / step) * step));
  }

  function drawProjection(result) {
    const canvas = $("#projection-chart");
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.max(1, window.devicePixelRatio || 1);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);
    const width = rect.width, height = rect.height;
    const pad = { top: 12, right: 12, bottom: 32, left: 58 };
    const chartW = width - pad.left - pad.right;
    const chartH = height - pad.top - pad.bottom;
    const max = Math.max(result.projectedRevenue * 6, 1) * 1.12;
    const y = value => pad.top + chartH - (value / max) * chartH;
    const formatAxis = value => {
      if (value >= 1000000) return "$" + (value / 1000000).toFixed(value % 1000000 ? 1 : 0) + "m";
      if (value >= 1000) return "$" + Math.round(value / 1000) + "k";
      return "$" + Math.round(value);
    };
    ctx.clearRect(0, 0, width, height);
    ctx.font = '9px "DM Sans", sans-serif';
    ctx.textBaseline = "middle";
    ctx.textAlign = "right";
    for (let i = 0; i <= 4; i++) {
      const value = max * i / 4;
      const yy = y(value);
      ctx.strokeStyle = "#eef2f7";
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(pad.left, Math.round(yy) + .5); ctx.lineTo(width - pad.right, Math.round(yy) + .5); ctx.stroke();
      ctx.fillStyle = "#94a3b8";
      ctx.fillText(formatAxis(value), pad.left - 9, yy);
    }
    const groupW = chartW / 6;
    const barW = Math.min(19, groupW * .25);
    for (let i = 0; i < 6; i++) {
      const xCenter = pad.left + groupW * (i + .5);
      const base = result.baselineRevenue * (i + 1);
      const projected = result.projectedRevenue * (i + 1);
      const baseY = y(base), projY = y(projected);
      ctx.fillStyle = "#cbd5e1";
      ctx.fillRect(xCenter - barW - 2, baseY, barW, Math.max(1, pad.top + chartH - baseY));
      ctx.fillStyle = "#2563eb";
      ctx.fillRect(xCenter + 2, projY, barW, Math.max(1, pad.top + chartH - projY));
      ctx.textAlign = "center";
      ctx.fillStyle = "#64748b";
      ctx.fillText(state.lang === "ru" ? String(i + 1) : String(i + 1), xCenter, height - 12);
    }
    ctx.textAlign = "left";
    ctx.fillStyle = "#94a3b8";
    ctx.fillText(t("chartMonth"), pad.left, height - 12);
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  async function copyShareLink() {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(window.location.href);
      } else {
        const temporary = document.createElement("textarea");
        temporary.value = window.location.href;
        temporary.setAttribute("readonly", "");
        temporary.style.position = "fixed";
        temporary.style.opacity = "0";
        document.body.appendChild(temporary);
        temporary.select();
        const copied = document.execCommand("copy");
        temporary.remove();
        if (!copied) throw new Error("Clipboard unavailable");
      }
      showToast(t("toastCopied"));
    } catch (error) {
      showToast(t("toastCopyFail"));
    }
  }

  function downloadSummary() {
    const result = calculate();
    const canvas = document.createElement("canvas");
    canvas.width = 1080; canvas.height = 1080;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#f8fafc"; ctx.fillRect(0, 0, 1080, 1080);
    ctx.fillStyle = "#ffffff"; ctx.fillRect(52, 52, 976, 976);
    ctx.strokeStyle = "#e2e8f0"; ctx.lineWidth = 2; ctx.strokeRect(52, 52, 976, 976);
    ctx.fillStyle = "#0f172a"; ctx.fillRect(52, 52, 976, 12);
    const left = 104;
    ctx.textAlign = "left";
    ctx.fillStyle = "#2563eb"; ctx.font = "700 20px Arial"; ctx.fillText(t("pngTitle"), left, 124);
    ctx.fillStyle = "#64748b"; ctx.font = "700 13px Arial"; ctx.fillText(t("pngSubtitle"), left, 154);
    ctx.fillStyle = "#0f172a"; ctx.font = "700 43px Arial"; ctx.fillText(money(result.projectedRevenue), left, 248);
    ctx.fillStyle = "#64748b"; ctx.font = "16px Arial"; ctx.fillText(t("pngRevenue"), left, 282);
    ctx.strokeStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(left, 320); ctx.lineTo(976, 320); ctx.stroke();
    const metricY = 380;
    const metrics = [
      [t("pngTier"), result.tier.name[state.lang]],
      [t("pngSpend"), money(state.spend)],
      [t("pngRoi"), percent(Math.round(result.netRoi)) + "  /  " + result.multiple.toFixed(1) + "x"],
      [t("pngInvestment"), money(result.monthlyInvestment)]
    ];
    metrics.forEach((item, index) => {
      const col = index % 2, row = Math.floor(index / 2);
      const x = left + col * 450, y = metricY + row * 125;
      ctx.fillStyle = "#64748b"; ctx.font = "700 13px Arial"; ctx.fillText(item[0].toUpperCase(), x, y);
      ctx.fillStyle = "#0f172a"; ctx.font = "700 25px Arial"; wrapCanvasText(ctx, item[1], x, y + 39, 390, 32);
    });
    const tableTop = 665;
    ctx.strokeStyle = "#e2e8f0"; ctx.beginPath(); ctx.moveTo(left, tableTop); ctx.lineTo(976, tableTop); ctx.stroke();
    ctx.fillStyle = "#64748b"; ctx.font = "700 13px Arial"; ctx.fillText(t("pngCosts"), left, tableTop + 35);
    const quoteRows = [
      [t("retainer"), money(result.tier.fee)],
      [t("adBudget"), money(state.spend)],
      ...Object.entries(ADDONS).filter(([key]) => state.addons[key] && ADDONS[key].frequency === "monthly").map(([, addon]) => [addon.label[state.lang], money(addon.price)])
    ];
    quoteRows.forEach((row, i) => {
      const yy = tableTop + 78 + i * 43;
      ctx.fillStyle = "#334155"; ctx.font = "16px Arial"; ctx.fillText(row[0], left, yy);
      ctx.textAlign = "right"; ctx.fillStyle = "#0f172a"; ctx.font = "700 16px Arial"; ctx.fillText(row[1], 976, yy); ctx.textAlign = "left";
      ctx.strokeStyle = "#f1f5f9"; ctx.beginPath(); ctx.moveTo(left, yy + 15); ctx.lineTo(976, yy + 15); ctx.stroke();
    });
    if (state.addons.tracking) {
      const yy = tableTop + 78 + quoteRows.length * 43;
      ctx.fillStyle = "#64748b"; ctx.font = "14px Arial"; ctx.fillText(ADDONS.tracking.label[state.lang] + " · " + t("oneTimeBill"), left, yy);
      ctx.textAlign = "right"; ctx.fillStyle = "#0f172a"; ctx.font = "700 14px Arial"; ctx.fillText(money(600), 976, yy); ctx.textAlign = "left";
    }
    ctx.fillStyle = "#94a3b8"; ctx.font = "12px Arial";
    const date = new Intl.DateTimeFormat(state.lang === "ru" ? "ru-RU" : "en-US", { year: "numeric", month: "long", day: "numeric" }).format(new Date());
    ctx.fillText(t("pngDate") + " · " + date, left, 954);
    ctx.fillText(t("pngDisclaimer"), left, 982);
    const link = document.createElement("a");
    link.download = "northstar-roi-estimate.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight) {
    const words = String(text).split(" ");
    let line = "", lineY = y;
    words.forEach(word => {
      const test = line ? line + " " + word : word;
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, lineY);
        line = word; lineY += lineHeight;
      } else line = test;
    });
    if (line) ctx.fillText(line, x, lineY);
  }

  function openModal() {
    lastFocusedElement = document.activeElement;
    $("#quote-modal").classList.add("is-open");
    $("#quote-modal").setAttribute("aria-hidden", "false");
    $("#modal-form-view").hidden = false;
    $("#modal-success").hidden = true;
    $("#modal-total").textContent = money(calculate().monthlyInvestment);
    setTimeout(() => $('input[name="email"]').focus(), 30);
  }
  function closeModal() {
    $("#quote-modal").classList.remove("is-open");
    $("#quote-modal").setAttribute("aria-hidden", "true");
    if (lastFocusedElement) lastFocusedElement.focus();
  }

  function bindEvents() {
    $("#ad-spend").addEventListener("input", event => { state.spend = Number(event.target.value); render(); });
    $("#conversion-rate").addEventListener("input", event => { state.cr = Number(event.target.value); render(); });
    $("#customer-ltv").addEventListener("input", event => { state.ltv = Number(event.target.value); render(); });
    $$('input[name="tier"]').forEach(input => input.addEventListener("change", event => { state.tier = event.target.value; render(); }));
    $$('input[name="tracking"], input[name="testing"], input[name="crm"]').forEach(input => input.addEventListener("change", event => { state.addons[event.target.value] = event.target.checked; render(); }));
    $$(".language-button").forEach(button => button.addEventListener("click", () => { state.lang = button.dataset.lang; applyTranslations(); }));
    $("#copy-link").addEventListener("click", copyShareLink);
    $("#download-png").addEventListener("click", downloadSummary);
    $("#lock-quote").addEventListener("click", openModal);
    $("#modal-close").addEventListener("click", closeModal);
    $("#success-close").addEventListener("click", closeModal);
    $("#quote-modal").addEventListener("click", event => { if (event.target === $("#quote-modal")) closeModal(); });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && $("#quote-modal").classList.contains("is-open")) closeModal();
    });
    $("#lead-form").addEventListener("submit", event => {
      event.preventDefault();
      if (!event.currentTarget.reportValidity()) return;
      $("#modal-form-view").hidden = true;
      $("#modal-success").hidden = false;
      $("#success-close").focus();
    });
    if ("ResizeObserver" in window) {
      const observer = new ResizeObserver(() => drawProjection(calculate()));
      observer.observe($("#projection-chart"));
    } else window.addEventListener("resize", () => drawProjection(calculate()));
  }

  function syncControls() {
    $("#ad-spend").value = state.spend;
    $("#conversion-rate").value = state.cr;
    $("#customer-ltv").value = state.ltv;
  }

  restoreUrlState();
  syncControls();
  bindEvents();
  applyTranslations();
})();