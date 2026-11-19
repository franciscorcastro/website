import "./nbus.css";
import {
  fetchStopRealtime,
  getSampleRealtime,
  NbusApiError,
  searchSampleStops,
  searchStops
} from "./api";
import { NBUS_COPY } from "./i18n";
import type { Arrival, NbusLocale, SavedStop, StopRealtime, StopSummary } from "./types";

const PINNED_KEY = "nbus-pinned-stops";
const RECENT_KEY = "nbus-recent-stops";
const REFRESH_INTERVAL_SEC = 20;
const MAX_RECENTS = 6;
const MAX_PINNED = 8;

const EXAMPLE_STOPS: SavedStop[] = [
  { code: "LFC", name: "LEÇA F.CLUBE" },
  { code: "BCM1", name: "BOAVISTA-CASA DA MÚSICA" },
  { code: "BLRB1", name: "BOLHÃO" }
];

export interface NbusWidgetOptions {
  locale: NbusLocale;
  mode: "embedded" | "standalone";
  initialStop?: string | null;
}

export interface NbusWidgetHandle {
  setLocale: (locale: NbusLocale) => void;
  reset: () => void;
  destroy: () => void;
}

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function readSavedStops(key: string): SavedStop[] {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is SavedStop =>
        typeof item === "object" &&
        item !== null &&
        typeof (item as SavedStop).code === "string" &&
        typeof (item as SavedStop).name === "string"
    );
  } catch {
    return [];
  }
}

function writeSavedStops(key: string, items: SavedStop[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

export function mountNbusWidget(
  container: HTMLElement,
  options: NbusWidgetOptions
): NbusWidgetHandle {
  let locale: NbusLocale = options.locale;
  let pinnedStops: SavedStop[] = readSavedStops(PINNED_KEY);
  let recentStops: SavedStop[] = readSavedStops(RECENT_KEY);

  let suggestions: StopSummary[] = [];
  let activeSuggestionIndex = -1;
  let isSearching = false;
  let suggestionsOpen = false;
  let searchDebounceId: number | null = null;
  let searchAbort: AbortController | null = null;

  let activeStopCode: string | null = null;
  let activeData: StopRealtime | null = null;
  let activeLineFilter: string | null = null;
  let isLoadingArrivals = false;
  let isDemoMode = false;
  let arrivalsError: { kind: "not_found" | "static_unavailable" | "network"; code: string } | null =
    null;
  let realtimeAbort: AbortController | null = null;
  let lastFetchedAt: Date | null = null;
  let secondsUntilRefresh = REFRESH_INTERVAL_SEC;

  const isStandalone = options.mode === "standalone";

  const copy = () => NBUS_COPY[locale];

  /* Build widget DOM */
  container.textContent = "";
  const root = el("div", "nbus-widget");

  const searchBlock = el("div");
  const searchForm = el("form", "nbus-search-form");
  searchForm.autocomplete = "off";
  searchForm.noValidate = true;

  const searchShell = el("div", "nbus-search-shell");
  searchShell.appendChild(el("span", "nbus-search-prompt", "$"));

  const inputId = isStandalone ? "nbus-stop-input" : "nbus-sandbox-input";
  const listId = isStandalone ? "nbus-suggestions" : "nbus-sandbox-suggestions";

  const stopInput = el("input", "nbus-search-input");
  stopInput.id = inputId;
  stopInput.type = "text";
  stopInput.name = "stop";
  stopInput.autocomplete = "off";
  stopInput.spellcheck = false;
  stopInput.setAttribute("role", "combobox");
  stopInput.setAttribute("aria-autocomplete", "list");
  stopInput.setAttribute("aria-expanded", "false");
  stopInput.setAttribute("aria-controls", listId);

  const clearBtn = el("button", "nbus-clear-btn");
  clearBtn.type = "button";
  clearBtn.hidden = true;

  const submitBtn = el("button", "btn-primary nbus-search-submit");
  submitBtn.type = "submit";

  searchShell.append(stopInput, clearBtn, submitBtn);

  const suggestionsEl = el("div", "nbus-suggestions");
  suggestionsEl.id = listId;
  suggestionsEl.setAttribute("role", "listbox");
  suggestionsEl.hidden = true;

  searchForm.append(searchShell, suggestionsEl);

  const quickStopsEl = el("div", "nbus-quick-stops");
  searchBlock.append(searchForm, quickStopsEl);

  const demoBannerEl = el("div", "nbus-demo-banner");
  demoBannerEl.hidden = true;

  const arrivalsBar = el("div", "nbus-arrivals-bar");
  arrivalsBar.hidden = true;

  const arrivalsTitleGroup = el("div", "nbus-arrivals-title-group");
  const stopNameEl = el("span", "nbus-arrivals-stop-name");
  const stopBadgeEl = el("span", "project-meta-badge");
  arrivalsTitleGroup.append(stopNameEl, stopBadgeEl);

  const arrivalsControls = el("div", "nbus-arrivals-controls");
  const liveStatusEl = el("span", "nbus-live-status");
  const pinBtn = el("button", "theme-toggle");
  pinBtn.type = "button";
  const refreshBtn = el("button", "theme-toggle");
  refreshBtn.type = "button";
  arrivalsControls.append(liveStatusEl, pinBtn, refreshBtn);

  arrivalsBar.append(arrivalsTitleGroup, arrivalsControls);

  const lineFiltersEl = el("div", "nbus-line-filters");
  lineFiltersEl.hidden = true;

  const arrivalsPanel = el("div");
  arrivalsPanel.setAttribute("aria-live", "polite");

  root.append(searchBlock, demoBannerEl, arrivalsBar, lineFiltersEl, arrivalsPanel);
  container.appendChild(root);

  /* Helpers */
  function isPinned(code: string): boolean {
    return pinnedStops.some((s) => s.code === code.toUpperCase());
  }

  function togglePin(code: string, name: string): void {
    const upper = code.toUpperCase();
    if (isPinned(upper)) {
      pinnedStops = pinnedStops.filter((s) => s.code !== upper);
    } else {
      pinnedStops = [{ code: upper, name }, ...pinnedStops.filter((s) => s.code !== upper)].slice(
        0,
        MAX_PINNED
      );
    }
    writeSavedStops(PINNED_KEY, pinnedStops);
    renderQuickStops();
    renderArrivalsBar();
  }

  function recordRecent(code: string, name: string): void {
    const upper = code.toUpperCase();
    recentStops = [{ code: upper, name }, ...recentStops.filter((s) => s.code !== upper)].slice(
      0,
      MAX_RECENTS
    );
    writeSavedStops(RECENT_KEY, recentStops);
    renderQuickStops();
  }

  function syncClearButton(): void {
    clearBtn.hidden = stopInput.value.length === 0;
  }

  function closeSuggestions(): void {
    suggestionsOpen = false;
    activeSuggestionIndex = -1;
    suggestionsEl.hidden = true;
    stopInput.setAttribute("aria-expanded", "false");
  }

  function openSuggestions(): void {
    suggestionsOpen = true;
    suggestionsEl.hidden = false;
    stopInput.setAttribute("aria-expanded", "true");
    renderSuggestions();
  }

  function renderQuickRow(label: string, items: SavedStop[]): HTMLDivElement {
    const row = el("div", "nbus-quick-row");
    row.appendChild(el("span", "nbus-quick-label", label));

    for (const item of items) {
      const isCurrent = activeStopCode === item.code;
      const btn = el("button", isCurrent ? "nbus-quick-chip is-current" : "nbus-quick-chip");
      btn.type = "button";
      btn.appendChild(el("strong", undefined, item.code));
      if (item.name && item.name !== item.code) {
        btn.appendChild(el("span", "nbus-quick-chip-name", item.name));
      }
      btn.addEventListener("click", () => {
        selectStop(item.code, item.name);
      });
      row.appendChild(btn);
    }
    return row;
  }

  function renderQuickStops(): void {
    const c = copy();
    quickStopsEl.replaceChildren();

    const pinnedCodes = new Set(pinnedStops.map((s) => s.code));
    const filteredRecents = recentStops.filter((s) => !pinnedCodes.has(s.code));

    if (pinnedStops.length > 0) {
      quickStopsEl.appendChild(renderQuickRow(c.pinnedLabel, pinnedStops));
    }
    if (filteredRecents.length > 0) {
      quickStopsEl.appendChild(renderQuickRow(c.recentLabel, filteredRecents));
    }
    if (pinnedStops.length === 0 && filteredRecents.length === 0) {
      quickStopsEl.appendChild(renderQuickRow(c.tryLabel, EXAMPLE_STOPS));
    }
  }

  function renderDemoBanner(): void {
    const c = copy();
    demoBannerEl.replaceChildren();
    if (!isDemoMode) {
      demoBannerEl.hidden = true;
      return;
    }
    demoBannerEl.hidden = false;
    demoBannerEl.appendChild(el("span", undefined, c.demoBanner));
    const retryLive = el("button", "theme-toggle", c.tryLiveAgain);
    retryLive.type = "button";
    retryLive.addEventListener("click", () => {
      isDemoMode = false;
      renderDemoBanner();
      if (activeStopCode) {
        void loadRealtime(activeStopCode, { fresh: true, initial: true });
      }
    });
    demoBannerEl.appendChild(retryLive);
  }

  function renderSuggestions(): void {
    const c = copy();
    suggestionsEl.replaceChildren();

    if (isSearching && suggestions.length === 0) {
      suggestionsEl.appendChild(el("div", "nbus-suggestion-state", c.searching));
      return;
    }

    if (suggestions.length === 0) {
      suggestionsEl.appendChild(el("div", "nbus-suggestion-state", c.noSuggestions));
      return;
    }

    suggestions.forEach((stop, index) => {
      const item = el(
        "button",
        index === activeSuggestionIndex
          ? "nbus-suggestion-item is-active"
          : "nbus-suggestion-item"
      );
      item.type = "button";
      item.setAttribute("role", "option");
      item.setAttribute("aria-selected", String(index === activeSuggestionIndex));

      const left = el("span", "nbus-suggestion-left");
      left.appendChild(el("span", "nbus-suggestion-code", stop.stop_code));
      left.appendChild(el("span", "nbus-suggestion-name", stop.stop_name));
      item.appendChild(left);

      if (stop.zone_id) {
        item.appendChild(el("span", "nbus-suggestion-zone", stop.zone_id));
      }

      item.addEventListener("mouseenter", () => {
        activeSuggestionIndex = index;
        updateSuggestionHighlight();
      });
      item.addEventListener("mousedown", (e) => {
        e.preventDefault();
      });
      item.addEventListener("click", () => {
        selectStop(stop.stop_code, stop.stop_name);
      });
      suggestionsEl.appendChild(item);
    });
  }

  function updateSuggestionHighlight(): void {
    const nodes = suggestionsEl.querySelectorAll<HTMLButtonElement>(".nbus-suggestion-item");
    nodes.forEach((node, idx) => {
      const active = idx === activeSuggestionIndex;
      node.classList.toggle("is-active", active);
      node.setAttribute("aria-selected", String(active));
      if (active) node.scrollIntoView({ block: "nearest" });
    });
  }

  function triggerSearch(query: string): void {
    if (searchDebounceId !== null) {
      window.clearTimeout(searchDebounceId);
      searchDebounceId = null;
    }
    if (searchAbort) {
      searchAbort.abort();
      searchAbort = null;
    }

    const trimmed = query.trim();
    if (!trimmed) {
      suggestions = [];
      isSearching = false;
      closeSuggestions();
      return;
    }

    if (isDemoMode) {
      suggestions = searchSampleStops(trimmed);
      activeSuggestionIndex = suggestions.length > 0 ? 0 : -1;
      isSearching = false;
      openSuggestions();
      return;
    }

    isSearching = true;
    openSuggestions();

    searchDebounceId = window.setTimeout(async () => {
      const controller = new AbortController();
      searchAbort = controller;
      try {
        const results = await searchStops(trimmed, controller.signal);
        if (controller.signal.aborted) return;
        suggestions = results;
        activeSuggestionIndex = results.length > 0 ? 0 : -1;
        isSearching = false;
        if (document.activeElement === stopInput) {
          openSuggestions();
        }
      } catch (err) {
        if ((err as Error).name === "AbortError") return;
        isSearching = false;
        if (err instanceof NbusApiError && err.isStaticUnavailable) {
          isDemoMode = true;
          renderDemoBanner();
          suggestions = searchSampleStops(trimmed);
          activeSuggestionIndex = suggestions.length > 0 ? 0 : -1;
        } else {
          suggestions = [];
        }
        if (suggestionsOpen) renderSuggestions();
      }
    }, 120);
  }

  function syncURL(stopCode: string | null, push = true): void {
    if (!isStandalone) return;
    const url = new URL(window.location.href);
    if (stopCode) {
      url.searchParams.set("stop", stopCode);
    } else {
      url.searchParams.delete("stop");
    }
    const next = url.pathname + (url.search ? url.search : "");
    if (push) {
      window.history.pushState({ stop: stopCode }, "", next);
    } else {
      window.history.replaceState({ stop: stopCode }, "", next);
    }
  }

  function selectStop(code: string, displayName?: string, pushHistory = true): void {
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode) return;

    const stopChanged = activeStopCode !== cleanCode;
    activeStopCode = cleanCode;
    if (stopChanged) {
      activeLineFilter = null;
      activeData = displayName
        ? {
            stop_id: cleanCode,
            stop_name: displayName,
            arrivals: [],
            last_updated: null,
            data_source: null
          }
        : null;
    }

    stopInput.value = cleanCode;
    syncClearButton();
    closeSuggestions();
    syncURL(cleanCode, pushHistory);
    renderQuickStops();
    void loadRealtime(cleanCode, { fresh: true, initial: stopChanged });
  }

  async function loadRealtime(
    stopCode: string,
    opts: { fresh?: boolean; initial?: boolean } = {}
  ): Promise<void> {
    if (isDemoMode) {
      const sample = getSampleRealtime(stopCode);
      isLoadingArrivals = false;
      if (sample) {
        activeData = sample;
        arrivalsError = null;
        lastFetchedAt = new Date();
        secondsUntilRefresh = REFRESH_INTERVAL_SEC;
        recordRecent(sample.stop_id, sample.stop_name);
      } else {
        activeData = null;
        arrivalsError = { kind: "not_found", code: stopCode };
      }
      renderDemoBanner();
      renderArrivalsAll();
      return;
    }

    if (realtimeAbort) realtimeAbort.abort();
    const controller = new AbortController();
    realtimeAbort = controller;

    isLoadingArrivals = true;
    if (opts.initial) arrivalsError = null;
    renderArrivalsBar();
    if (opts.initial && (!activeData || activeData.arrivals.length === 0)) {
      renderArrivalsBody();
    }

    try {
      const data = await fetchStopRealtime(stopCode, {
        fresh: opts.fresh,
        signal: controller.signal
      });
      if (controller.signal.aborted) return;

      activeData = data;
      arrivalsError = null;
      isLoadingArrivals = false;
      lastFetchedAt = new Date();
      secondsUntilRefresh = REFRESH_INTERVAL_SEC;

      if (isStandalone) {
        document.title = `${data.stop_id} · ${data.stop_name} — nbus`;
      }
      recordRecent(data.stop_id, data.stop_name);
      renderArrivalsAll();
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      isLoadingArrivals = false;
      secondsUntilRefresh = REFRESH_INTERVAL_SEC;

      if (err instanceof NbusApiError && err.isStaticUnavailable) {
        activeData = null;
        arrivalsError = { kind: "static_unavailable", code: stopCode };
      } else if (err instanceof NbusApiError && err.status === 404) {
        activeData = null;
        arrivalsError = { kind: "not_found", code: stopCode };
      } else {
        arrivalsError = { kind: "network", code: stopCode };
      }
      renderArrivalsAll();
    }
  }

  /* Formatting */
  function formatClockTime(iso: string | null): string {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    return d.toLocaleTimeString(locale === "pt" ? "pt-PT" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false
    });
  }

  function formatUpdatedClock(d: Date): string {
    return d.toLocaleTimeString(locale === "pt" ? "pt-PT" : "en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false
    });
  }

  function isLiveArrival(arrival: Arrival, dataSource: string | null): boolean {
    const status = (arrival.status || "").toUpperCase();
    if (status === "SCHEDULED") return false;
    if (dataSource && dataSource.toLowerCase() !== "realtime") return false;
    if (!arrival.estimated_arrival_time && arrival.scheduled_arrival_time) return false;
    return true;
  }

  function formatStatus(
    arrival: Arrival,
    dataSource: string | null
  ): { live: boolean; tag: string; detail: string; delayed: boolean } {
    const c = copy();
    const live = isLiveArrival(arrival, dataSource);
    const status = (arrival.status || "").toUpperCase();

    if (!live) {
      return { live: false, tag: c.scheduledBadge, detail: c.scheduled, delayed: false };
    }

    const delayRounded =
      arrival.delay_minutes !== null && arrival.delay_minutes !== undefined
        ? Math.round(Math.abs(arrival.delay_minutes))
        : 0;

    if (status === "ARRIVING") {
      return { live: true, tag: c.liveBadge, detail: c.arriving, delayed: false };
    }
    if (status === "DELAYED") {
      return { live: true, tag: c.liveBadge, detail: c.delayed(delayRounded), delayed: true };
    }
    if (status === "EARLY") {
      return { live: true, tag: c.liveBadge, detail: c.early(delayRounded), delayed: false };
    }
    if (status === "ON_TIME") {
      return { live: true, tag: c.liveBadge, detail: c.onTime, delayed: false };
    }
    return {
      live: true,
      tag: c.liveBadge,
      detail: status ? status.toLowerCase().replace(/_/g, " ") : c.onTime,
      delayed: false
    };
  }

  function buildStatusBadge(
    status: { live: boolean; tag: string; detail: string; delayed: boolean },
    className: string
  ): HTMLSpanElement {
    const wrap = el(
      "span",
      [className, status.live ? "is-live" : "is-scheduled", status.delayed ? "is-delayed" : ""]
        .filter(Boolean)
        .join(" ")
    );
    const pill = el("span", status.live ? "nbus-source-pill is-live" : "nbus-source-pill is-scheduled");
    pill.appendChild(
      el("span", status.live ? "nbus-source-dot is-live" : "nbus-source-dot is-scheduled")
    );
    pill.appendChild(el("span", undefined, status.tag));
    wrap.appendChild(pill);
    if (status.live) {
      wrap.appendChild(el("span", "nbus-status-detail", status.detail));
    }
    return wrap;
  }

  function formatEta(arrival: Arrival): { text: string; imminent: boolean } {
    const c = copy();
    if (arrival.arrival_minutes === null || arrival.arrival_minutes === undefined) {
      return { text: "—", imminent: false };
    }
    const mins = Math.max(0, Math.round(arrival.arrival_minutes));
    return { text: c.formatEtaMinutes(mins), imminent: mins <= 4 };
  }

  function sanitizeColor(hex?: string): string | null {
    if (!hex) return null;
    const trimmed = hex.trim();
    return /^#[0-9a-fA-F]{3,8}$/.test(trimmed) ? trimmed : null;
  }

  /* Render arrivals */
  function renderArrivalsAll(): void {
    renderArrivalsBar();
    renderLineFilters();
    renderArrivalsBody();
  }

  function updateLiveStatusText(): void {
    const c = copy();
    if (!activeStopCode) {
      liveStatusEl.textContent = "";
      return;
    }
    if (isDemoMode) {
      liveStatusEl.textContent = c.demoModeLabel;
      return;
    }
    if (!lastFetchedAt) {
      liveStatusEl.textContent = "";
      return;
    }
    liveStatusEl.textContent = c.updatedAt(formatUpdatedClock(lastFetchedAt), secondsUntilRefresh);
  }

  function renderArrivalsBar(): void {
    const c = copy();
    if (!activeStopCode) {
      arrivalsBar.hidden = true;
      return;
    }
    arrivalsBar.hidden = false;
    stopNameEl.textContent = activeData?.stop_name || activeStopCode;
    stopBadgeEl.textContent = activeData?.stop_id || activeStopCode;

    const pinned = isPinned(activeStopCode);
    pinBtn.textContent = pinned ? c.pinned : c.pin;
    pinBtn.setAttribute("aria-pressed", String(pinned));

    refreshBtn.textContent = isLoadingArrivals ? c.refreshing : c.refresh;
    refreshBtn.disabled = isLoadingArrivals;
    updateLiveStatusText();
  }

  function renderLineFilters(): void {
    const c = copy();
    lineFiltersEl.replaceChildren();

    if (!activeData || activeData.arrivals.length === 0) {
      lineFiltersEl.hidden = true;
      return;
    }

    const uniqueLines = Array.from(
      new Set(activeData.arrivals.map((a) => a.route_short_name))
    ).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    if (uniqueLines.length <= 1) {
      lineFiltersEl.hidden = true;
      return;
    }

    if (activeLineFilter && !uniqueLines.includes(activeLineFilter)) {
      activeLineFilter = null;
    }

    const allBtn = el("button", "filter-btn", `${c.allLines} (${activeData.arrivals.length})`);
    allBtn.type = "button";
    allBtn.setAttribute("aria-pressed", String(activeLineFilter === null));
    allBtn.addEventListener("click", () => {
      activeLineFilter = null;
      renderLineFilters();
      renderArrivalsBody();
    });
    lineFiltersEl.appendChild(allBtn);

    for (const line of uniqueLines) {
      const btn = el("button", "filter-btn", line);
      btn.type = "button";
      btn.setAttribute("aria-pressed", String(activeLineFilter === line));
      btn.addEventListener("click", () => {
        activeLineFilter = activeLineFilter === line ? null : line;
        renderLineFilters();
        renderArrivalsBody();
      });
      lineFiltersEl.appendChild(btn);
    }

    lineFiltersEl.hidden = false;
  }

  function renderArrivalsBody(): void {
    const c = copy();
    arrivalsPanel.replaceChildren();

    if (!activeStopCode) {
      const box = el("div", "nbus-state-box");
      box.appendChild(el("div", "nbus-state-title", c.emptyPromptTitle));
      box.appendChild(el("p", "nbus-state-body", c.emptyPromptBody));
      arrivalsPanel.appendChild(box);
      return;
    }

    if (isLoadingArrivals && (!activeData || activeData.arrivals.length === 0) && !arrivalsError) {
      const box = el("div", "nbus-state-box");
      box.appendChild(el("div", "nbus-state-title", c.loadingStop(activeStopCode)));
      arrivalsPanel.appendChild(box);
      return;
    }

    if (arrivalsError && (!activeData || activeData.arrivals.length === 0)) {
      const box = el("div", "nbus-state-box");
      if (arrivalsError.kind === "static_unavailable") {
        box.appendChild(el("div", "nbus-state-title", c.apiUnavailableTitle));
        box.appendChild(el("p", "nbus-state-body", c.apiUnavailableBody));
        const actions = el("div", "nbus-state-actions");
        const demoBtn = el("button", "btn-primary", c.loadSampleData);
        demoBtn.type = "button";
        demoBtn.addEventListener("click", () => {
          isDemoMode = true;
          renderDemoBanner();
          const target = getSampleRealtime(activeStopCode || "LFC") ? activeStopCode || "LFC" : "LFC";
          selectStop(target, undefined, false);
        });
        const retryBtn = el("button", "btn-secondary", c.retry);
        retryBtn.type = "button";
        retryBtn.addEventListener("click", () => {
          if (activeStopCode) {
            void loadRealtime(activeStopCode, { fresh: true, initial: true });
          }
        });
        actions.append(demoBtn, retryBtn);
        box.appendChild(actions);
      } else {
        const msg =
          arrivalsError.kind === "not_found"
            ? c.stopNotFound(arrivalsError.code)
            : c.fetchFailed;
        box.appendChild(el("div", "nbus-state-title", msg));
        if (arrivalsError.kind === "network") {
          const actions = el("div", "nbus-state-actions");
          const retry = el("button", "btn-primary", c.retry);
          retry.type = "button";
          retry.addEventListener("click", () => {
            if (activeStopCode) {
              void loadRealtime(activeStopCode, { fresh: true, initial: true });
            }
          });
          actions.appendChild(retry);
          box.appendChild(actions);
        }
      }
      arrivalsPanel.appendChild(box);
      return;
    }

    const allArrivals = activeData?.arrivals ?? [];
    const dataSource = activeData?.data_source ?? null;
    const visible = activeLineFilter
      ? allArrivals.filter((a) => a.route_short_name === activeLineFilter)
      : allArrivals;

    if (visible.length === 0) {
      const box = el("div", "nbus-state-box");
      box.appendChild(el("div", "nbus-state-title", c.noArrivals));
      arrivalsPanel.appendChild(box);
      return;
    }

    const sheet = el("div", "nbus-arrivals-sheet");
    const head = el("div", "nbus-arrivals-head");
    head.appendChild(el("span", undefined, c.colLine));
    head.appendChild(el("span", undefined, c.colDestination));
    head.appendChild(el("span", "nbus-arrivals-head-status", c.colStatus));
    head.appendChild(el("span", "nbus-arrivals-head-eta", c.colEta));
    sheet.appendChild(head);

    for (const arrival of visible) {
      const eta = formatEta(arrival);
      const status = formatStatus(arrival, dataSource);
      const clock = formatClockTime(arrival.estimated_arrival_time ?? arrival.scheduled_arrival_time);

      const row = el("div", eta.imminent ? "nbus-arrival-row is-imminent" : "nbus-arrival-row");

      const lineCell = el("div");
      const pill = el("span", "nbus-arrival-line");
      const swatch = el("span", "nbus-route-swatch");
      const safeColor = sanitizeColor(arrival.route_color);
      if (safeColor) swatch.style.backgroundColor = safeColor;
      pill.append(swatch, el("span", undefined, arrival.route_short_name));
      lineCell.appendChild(pill);

      const destWrap = el("div", "nbus-arrival-dest-wrap");
      destWrap.appendChild(el("span", "nbus-arrival-dest", arrival.trip_headsign || "—"));
      destWrap.appendChild(buildStatusBadge(status, "nbus-arrival-status-mobile"));

      const statusCell = buildStatusBadge(status, "nbus-arrival-status");

      const etaCell = el("div", "nbus-arrival-eta");
      const etaMain = el("span", "nbus-arrival-eta-main");
      if (eta.imminent) etaMain.appendChild(el("span", "status-dot"));
      etaMain.appendChild(el("span", undefined, eta.text));
      etaCell.appendChild(etaMain);
      if (clock) etaCell.appendChild(el("span", "nbus-arrival-eta-clock", clock));

      row.append(lineCell, destWrap, statusCell, etaCell);
      sheet.appendChild(row);
    }

    arrivalsPanel.appendChild(sheet);
  }

  function syncCopy(): void {
    const c = copy();
    stopInput.placeholder = c.inputPlaceholder;
    clearBtn.textContent = c.clearLabel;
    submitBtn.textContent = c.goLabel;
    renderQuickStops();
    renderDemoBanner();
    renderArrivalsAll();
    if (suggestionsOpen) renderSuggestions();
  }

  async function handleSubmit(): Promise<void> {
    const raw = stopInput.value.trim();
    if (!raw) return;

    if (suggestionsOpen && activeSuggestionIndex >= 0 && suggestions[activeSuggestionIndex]) {
      const picked = suggestions[activeSuggestionIndex];
      selectStop(picked.stop_code, picked.stop_name);
      return;
    }

    const upper = raw.toUpperCase();
    const exact = suggestions.find((s) => s.stop_code.toUpperCase() === upper);
    if (exact) {
      selectStop(exact.stop_code, exact.stop_name);
      return;
    }

    if (/^[A-Za-z0-9_-]{1,12}$/.test(raw)) {
      selectStop(upper);
      return;
    }

    try {
      const results = isDemoMode ? searchSampleStops(raw) : await searchStops(raw);
      if (results.length > 0) {
        selectStop(results[0].stop_code, results[0].stop_name);
        return;
      }
    } catch (err) {
      if (err instanceof NbusApiError && err.isStaticUnavailable) {
        activeStopCode = upper;
        activeData = null;
        arrivalsError = { kind: "static_unavailable", code: raw };
        closeSuggestions();
        renderArrivalsAll();
        return;
      }
    }

    activeStopCode = upper;
    activeData = null;
    arrivalsError = { kind: "not_found", code: raw };
    closeSuggestions();
    renderArrivalsAll();
  }

  /* Listeners */
  stopInput.addEventListener("input", () => {
    syncClearButton();
    triggerSearch(stopInput.value);
  });

  stopInput.addEventListener("focus", () => {
    if (stopInput.value.trim() && suggestions.length > 0) {
      openSuggestions();
    }
  });

  stopInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" && suggestionsOpen && suggestions.length > 0) {
      e.preventDefault();
      activeSuggestionIndex = (activeSuggestionIndex + 1) % suggestions.length;
      updateSuggestionHighlight();
    } else if (e.key === "ArrowUp" && suggestionsOpen && suggestions.length > 0) {
      e.preventDefault();
      activeSuggestionIndex =
        activeSuggestionIndex <= 0 ? suggestions.length - 1 : activeSuggestionIndex - 1;
      updateSuggestionHighlight();
    } else if (e.key === "Escape") {
      if (suggestionsOpen) {
        e.preventDefault();
        closeSuggestions();
      } else if (stopInput.value) {
        e.preventDefault();
        stopInput.value = "";
        syncClearButton();
      }
    }
  });

  clearBtn.addEventListener("click", () => {
    stopInput.value = "";
    syncClearButton();
    suggestions = [];
    closeSuggestions();
    stopInput.focus();
  });

  searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    void handleSubmit();
  });

  pinBtn.addEventListener("click", () => {
    if (!activeStopCode) return;
    togglePin(activeStopCode, activeData?.stop_name || activeStopCode);
  });

  refreshBtn.addEventListener("click", () => {
    if (!activeStopCode || isLoadingArrivals) return;
    void loadRealtime(activeStopCode, { fresh: true });
  });

  const onDocumentClick = (e: MouseEvent) => {
    if (!searchForm.contains(e.target as Node)) {
      closeSuggestions();
    }
  };
  document.addEventListener("click", onDocumentClick);

  const onKeyDown = (e: KeyboardEvent) => {
    if (!isStandalone || e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    const inInput =
      target !== null &&
      (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);

    if (e.key === "/" && !inInput) {
      e.preventDefault();
      stopInput.focus();
      stopInput.select();
    } else if (e.key === "r" && !inInput && activeStopCode && !isLoadingArrivals) {
      e.preventDefault();
      void loadRealtime(activeStopCode, { fresh: true });
    }
  };
  document.addEventListener("keydown", onKeyDown);

  const intervalId = window.setInterval(() => {
    if (!activeStopCode || document.hidden || isLoadingArrivals || isDemoMode) return;
    if (arrivalsError?.kind === "not_found" || arrivalsError?.kind === "static_unavailable") return;

    secondsUntilRefresh -= 1;
    if (secondsUntilRefresh <= 0) {
      secondsUntilRefresh = REFRESH_INTERVAL_SEC;
      void loadRealtime(activeStopCode, { fresh: true });
    } else {
      updateLiveStatusText();
    }
  }, 1000);

  const onVisibilityChange = () => {
    if (
      !document.hidden &&
      activeStopCode &&
      !isLoadingArrivals &&
      !isDemoMode &&
      arrivalsError?.kind !== "not_found" &&
      arrivalsError?.kind !== "static_unavailable"
    ) {
      void loadRealtime(activeStopCode, { fresh: true });
    }
  };
  document.addEventListener("visibilitychange", onVisibilityChange);

  const onPopState = () => {
    if (!isStandalone) return;
    const stop = new URLSearchParams(window.location.search).get("stop");
    if (stop) {
      selectStop(stop, undefined, false);
    } else {
      reset();
    }
  };
  window.addEventListener("popstate", onPopState);

  function reset(): void {
    activeStopCode = null;
    activeData = null;
    activeLineFilter = null;
    arrivalsError = null;
    lastFetchedAt = null;
    stopInput.value = "";
    syncClearButton();
    closeSuggestions();
    syncURL(null, true);
    if (isStandalone) {
      document.title = "nbus — STCP live bus arrivals";
    }
    renderQuickStops();
    renderArrivalsAll();
  }

  /* Boot */
  syncCopy();
  const initialStop =
    options.initialStop ?? (isStandalone ? new URLSearchParams(window.location.search).get("stop") : null);
  if (initialStop) {
    selectStop(initialStop, undefined, false);
  } else {
    renderArrivalsAll();
  }

  return {
    setLocale(next: NbusLocale) {
      if (next === locale) return;
      locale = next;
      syncCopy();
    },
    reset,
    destroy() {
      window.clearInterval(intervalId);
      if (searchDebounceId !== null) window.clearTimeout(searchDebounceId);
      searchAbort?.abort();
      realtimeAbort?.abort();
      document.removeEventListener("click", onDocumentClick);
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("popstate", onPopState);
    }
  };
}
