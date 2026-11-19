import type { NbusLocale } from "./types";

export interface NbusCopy {
  navSubtitle: string;
  backToPortfolio: string;
  openStandalone: string;
  lookupHeading: string;
  lookupHintStandalone: string;
  lookupHintEmbedded: string;
  inputPlaceholder: string;
  clearLabel: string;
  goLabel: string;
  arrivalsHeading: string;
  pinnedLabel: string;
  recentLabel: string;
  tryLabel: string;
  pin: string;
  pinned: string;
  refresh: string;
  refreshing: string;
  allLines: string;
  colLine: string;
  colDestination: string;
  colStatus: string;
  colEta: string;
  formatEtaMinutes: (mins: number) => string;
  liveBadge: string;
  scheduledBadge: string;
  arriving: string;
  onTime: string;
  delayed: (mins: number) => string;
  early: (mins: number) => string;
  scheduled: string;
  updatedAt: (time: string, nextSec: number) => string;
  demoBanner: string;
  demoModeLabel: string;
  tryLiveAgain: string;
  loadSampleData: string;
  loadingStop: (code: string) => string;
  searching: string;
  noSuggestions: string;
  emptyPromptTitle: string;
  emptyPromptBody: string;
  noArrivals: string;
  stopNotFound: (code: string) => string;
  apiUnavailableTitle: string;
  apiUnavailableBody: string;
  fetchFailed: string;
  retry: string;
  footerSource: string;
  footerKeys: string;
}

export const NBUS_COPY: Record<NbusLocale, NbusCopy> = {
  en: {
    navSubtitle: "stcp live arrivals · porto",
    backToPortfolio: "← francisco.nrio.eu",
    openStandalone: "open standalone (/nbus/) →",
    lookupHeading: "Stop lookup",
    lookupHintStandalone: "code or name · press / to focus",
    lookupHintEmbedded: "enter an stcp stop code or name",
    inputPlaceholder: "LFC, BCM1, Bolhão, Casa da Música...",
    clearLabel: "clear",
    goLabel: "go",
    arrivalsHeading: "Next buses",
    pinnedLabel: "pinned:",
    recentLabel: "recent:",
    tryLabel: "try:",
    pin: "pin",
    pinned: "pinned",
    refresh: "refresh",
    refreshing: "refreshing...",
    allLines: "all",
    colLine: "line",
    colDestination: "destination",
    colStatus: "status",
    colEta: "eta",
    formatEtaMinutes: (mins) => {
      if (mins === 0) return "now";
      if (mins <= 60) return `${mins} min`;
      const hours = Math.floor(mins / 60);
      const rem = mins % 60;
      if (rem === 0) return `${hours}h`;
      return rem === 1 ? `${hours}h1min` : `${hours}h${rem}mins`;
    },
    liveBadge: "live",
    scheduledBadge: "sched",
    arriving: "arriving",
    onTime: "on time",
    delayed: (mins) => (mins > 0 ? `delayed +${mins}m` : "delayed"),
    early: (mins) => (mins > 0 ? `early -${mins}m` : "early"),
    scheduled: "scheduled",
    updatedAt: (time, nextSec) => `updated ${time} · next in ${nextSec}s`,
    demoBanner:
      "Sample snapshot mode — no live STCP API proxy is connected to this static host yet. Point VITE_NBUS_API_BASE at the Go server (or Cloudflare Worker) for live STCP arrivals.",
    demoModeLabel: "sample snapshot",
    tryLiveAgain: "retry live api",
    loadSampleData: "explore sample data",
    loadingStop: (code) => `loading live arrivals for ${code}...`,
    searching: "searching stops...",
    noSuggestions: "no matching stops",
    emptyPromptTitle: "Enter an STCP stop code or name above",
    emptyPromptBody:
      "Type a code like LFC or BCM1, or search by name like Bolhão or Casa da Música.",
    noArrivals: "No upcoming buses reported for this stop right now.",
    stopNotFound: (code) => `Stop "${code}" was not found. Try searching by stop name.`,
    apiUnavailableTitle: "Live STCP proxy is not connected on this host",
    apiUnavailableBody:
      "STCP's API blocks direct browser CORS requests, so nbus proxies them through its Go server. Run the Go server locally or set VITE_NBUS_API_BASE, or load a sample snapshot to test the interface.",
    fetchFailed: "Could not reach the nbus API right now. Check connection and try again.",
    retry: "retry",
    footerSource: "nbus · live data via stcp.pt",
    footerKeys: "/ search · r refresh"
  },
  pt: {
    navSubtitle: "horários stcp ao vivo · porto",
    backToPortfolio: "← francisco.nrio.eu",
    openStandalone: "abrir app dedicada (/nbus/) →",
    lookupHeading: "Procurar paragem",
    lookupHintStandalone: "código ou nome · prima / para focar",
    lookupHintEmbedded: "introduz o código ou nome de uma paragem stcp",
    inputPlaceholder: "LFC, BCM1, Bolhão, Casa da Música...",
    clearLabel: "limpar",
    goLabel: "ver",
    arrivalsHeading: "Próximos autocarros",
    pinnedLabel: "fixadas:",
    recentLabel: "recentes:",
    tryLabel: "exemplos:",
    pin: "fixar",
    pinned: "fixada",
    refresh: "atualizar",
    refreshing: "a atualizar...",
    allLines: "todas",
    colLine: "linha",
    colDestination: "destino",
    colStatus: "estado",
    colEta: "chegada",
    formatEtaMinutes: (mins) => {
      if (mins === 0) return "agora";
      if (mins <= 60) return `${mins} min`;
      const hours = Math.floor(mins / 60);
      const rem = mins % 60;
      if (rem === 0) return `${hours}h`;
      return `${hours}h${rem}min`;
    },
    liveBadge: "ao vivo",
    scheduledBadge: "previsto",
    arriving: "a chegar",
    onTime: "a horas",
    delayed: (mins) => (mins > 0 ? `atrasado +${mins}m` : "atrasado"),
    early: (mins) => (mins > 0 ? `adiantado -${mins}m` : "adiantado"),
    scheduled: "horário previsto",
    updatedAt: (time, nextSec) => `atualizado ${time} · próx. em ${nextSec}s`,
    demoBanner:
      "Modo de demonstração — este alojamento estático ainda não tem um proxy da API STCP configurado. Aponta VITE_NBUS_API_BASE para o servidor Go (ou Cloudflare Worker) para dados ao vivo.",
    demoModeLabel: "dados de exemplo",
    tryLiveAgain: "tentar api ao vivo",
    loadSampleData: "explorar dados de exemplo",
    loadingStop: (code) => `a carregar horários para ${code}...`,
    searching: "a procurar paragens...",
    noSuggestions: "nenhuma paragem encontrada",
    emptyPromptTitle: "Introduz o código ou nome de uma paragem STCP",
    emptyPromptBody:
      "Escreve um código como LFC ou BCM1, ou procura por nome como Bolhão ou Casa da Música.",
    noArrivals: "Sem próximos autocarros previstos nesta paragem de momento.",
    stopNotFound: (code) => `Paragem "${code}" não encontrada. Tenta procurar pelo nome.`,
    apiUnavailableTitle: "Proxy ao vivo da STCP não ligado neste host",
    apiUnavailableBody:
      "A API da STCP bloqueia pedidos CORS diretos do browser, pelo que o nbus usa o servidor Go como proxy. Executa o servidor Go localmente, configura VITE_NBUS_API_BASE, ou carrega dados de exemplo para testar a interface.",
    fetchFailed: "Não foi possível contactar a API do nbus. Tenta novamente.",
    retry: "tentar de novo",
    footerSource: "nbus · dados ao vivo via stcp.pt",
    footerKeys: "/ procurar · r atualizar"
  }
};
