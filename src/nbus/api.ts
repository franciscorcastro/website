import type { StopRealtime, StopSummary } from "./types";

export class NbusApiError extends Error {
  readonly status: number;
  readonly isStaticUnavailable: boolean;

  constructor(status: number, message: string, isStaticUnavailable = false) {
    super(message);
    this.status = status;
    this.isStaticUnavailable = isStaticUnavailable;
  }
}

export function resolveApiBase(): string {
  const fromQuery = new URLSearchParams(window.location.search).get("api")?.trim();
  if (fromQuery && /^https?:\/\//i.test(fromQuery)) {
    return fromQuery.replace(/\/+$/, "");
  }
  const fromEnv = (import.meta.env.VITE_NBUS_API_BASE as string | undefined)?.trim();
  if (fromEnv) {
    return fromEnv.replace(/\/+$/, "");
  }
  return "";
}

function apiHeaders(): Record<string, string> {
  const headers: Record<string, string> = { Accept: "application/json" };
  const apiKey = (import.meta.env.VITE_NBUS_API_KEY as string | undefined)?.trim();
  if (apiKey) {
    headers["X-API-Key"] = apiKey;
  }
  return headers;
}

async function parseJsonOrStaticError<T>(res: Response): Promise<T> {
  const contentType = res.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    throw new NbusApiError(res.status, "API proxy unavailable on static host", true);
  }
  return (await res.json()) as T;
}

export async function searchStops(
  query: string,
  signal?: AbortSignal
): Promise<StopSummary[]> {
  const base = resolveApiBase();
  const params = new URLSearchParams({ q: query, limit: "12" });
  const res = await fetch(`${base}/api/stops?${params.toString()}`, {
    headers: apiHeaders(),
    signal
  });

  if (!res.ok) {
    const contentType = res.headers.get("content-type") ?? "";
    const staticMiss = !contentType.includes("application/json");
    throw new NbusApiError(res.status, `Search failed (${res.status})`, staticMiss);
  }

  const data = await parseJsonOrStaticError<{ stops?: StopSummary[] }>(res);
  return data.stops ?? [];
}

export async function fetchStopRealtime(
  stopId: string,
  options?: { fresh?: boolean; signal?: AbortSignal }
): Promise<StopRealtime> {
  const base = resolveApiBase();
  const cleanId = stopId.trim().toUpperCase();
  const suffix = options?.fresh ? "?fresh=1" : "";
  const res = await fetch(
    `${base}/api/stops/${encodeURIComponent(cleanId)}/realtime${suffix}`,
    {
      headers: apiHeaders(),
      signal: options?.signal
    }
  );

  if (!res.ok) {
    const contentType = res.headers.get("content-type") ?? "";
    if (!contentType.includes("application/json")) {
      throw new NbusApiError(res.status, "API proxy unavailable on static host", true);
    }
    let msg = `Request failed (${res.status})`;
    try {
      const payload = (await res.json()) as { error?: string };
      if (payload.error) msg = payload.error;
    } catch {
      // ignore
    }
    throw new NbusApiError(res.status, msg, false);
  }

  return parseJsonOrStaticError<StopRealtime>(res);
}

/* Honest sample snapshot fallback for static hosts without an active STCP proxy */
export const SAMPLE_STOPS: StopSummary[] = [
  { stop_id: "LFC", stop_code: "LFC", stop_name: "LEÇA F.CLUBE", zone_id: "MTS2" },
  { stop_id: "LFC2", stop_code: "LFC2", stop_name: "LEÇA F. CLUBE", zone_id: "MTS2" },
  { stop_id: "BCM1", stop_code: "BCM1", stop_name: "BOAVISTA-CASA DA MÚSICA", zone_id: "PRT1" },
  { stop_id: "BCM4", stop_code: "BCM4", stop_name: "BOAVISTA-CASA DA MÚSICA", zone_id: "PRT1" },
  { stop_id: "BLRB1", stop_code: "BLRB1", stop_name: "BOLHÃO", zone_id: "PRT1" },
  { stop_id: "AEPT1", stop_code: "AEPT1", stop_name: "AEROPORTO", zone_id: "MAI2" }
];

function foldText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function searchSampleStops(query: string): StopSummary[] {
  const q = foldText(query);
  if (!q) return SAMPLE_STOPS;
  return SAMPLE_STOPS.filter(
    (s) => foldText(s.stop_code).includes(q) || foldText(s.stop_name).includes(q)
  );
}

function futureIso(offsetMinutes: number): string {
  return new Date(Date.now() + offsetMinutes * 60_000).toISOString();
}

export function getSampleRealtime(stopCode: string): StopRealtime | null {
  const upper = stopCode.trim().toUpperCase();
  const stop = SAMPLE_STOPS.find((s) => s.stop_code === upper);
  if (!stop) return null;

  const nowIso = new Date().toISOString();
  if (upper === "BCM1" || upper === "BCM4") {
    return {
      stop_id: stop.stop_id,
      stop_name: stop.stop_name,
      last_updated: nowIso,
      data_source: "realtime",
      arrivals: [
        {
          route_short_name: "201",
          route_color: "#417DBD",
          trip_headsign: "Viso",
          estimated_arrival_time: futureIso(0),
          scheduled_arrival_time: null,
          delay_minutes: 0,
          arrival_minutes: 0,
          status: "ARRIVING"
        },
        {
          route_short_name: "502",
          route_color: "#F5D24C",
          trip_headsign: "Matosinhos (Mercado)",
          estimated_arrival_time: futureIso(4),
          scheduled_arrival_time: null,
          delay_minutes: 0,
          arrival_minutes: 4,
          status: "ON_TIME"
        },
        {
          route_short_name: "601",
          route_color: "#51a931",
          trip_headsign: "Aeroporto",
          estimated_arrival_time: futureIso(14),
          scheduled_arrival_time: null,
          delay_minutes: 6.4,
          arrival_minutes: 14,
          status: "DELAYED"
        },
        {
          route_short_name: "202",
          route_color: "#417DBD",
          trip_headsign: "Passeio Alegre",
          estimated_arrival_time: null,
          scheduled_arrival_time: futureIso(73),
          delay_minutes: null,
          arrival_minutes: 73,
          status: "SCHEDULED"
        }
      ]
    };
  }

  if (upper === "BLRB1") {
    return {
      stop_id: stop.stop_id,
      stop_name: stop.stop_name,
      last_updated: nowIso,
      data_source: "realtime",
      arrivals: [
        {
          route_short_name: "200",
          route_color: "#417DBD",
          trip_headsign: "Cast. Queijo",
          estimated_arrival_time: futureIso(6),
          scheduled_arrival_time: null,
          delay_minutes: 0,
          arrival_minutes: 6,
          status: "ON_TIME"
        },
        {
          route_short_name: "200",
          route_color: "#417DBD",
          trip_headsign: "Cast. Queijo",
          estimated_arrival_time: futureIso(21),
          scheduled_arrival_time: null,
          delay_minutes: 3.1,
          arrival_minutes: 21,
          status: "DELAYED"
        },
        {
          route_short_name: "200",
          route_color: "#417DBD",
          trip_headsign: "Cast. Queijo",
          estimated_arrival_time: null,
          scheduled_arrival_time: futureIso(65),
          delay_minutes: null,
          arrival_minutes: 65,
          status: "SCHEDULED"
        }
      ]
    };
  }

  return {
    stop_id: stop.stop_id,
    stop_name: stop.stop_name,
    last_updated: nowIso,
    data_source: "realtime",
    arrivals: [
      {
        route_short_name: "508",
        route_color: "#F5D24C",
        trip_headsign: "Cabo do Mundo",
        estimated_arrival_time: futureIso(3),
        scheduled_arrival_time: null,
        delay_minutes: 9.2,
        arrival_minutes: 3,
        status: "DELAYED"
      },
      {
        route_short_name: "507",
        route_color: "#F5D24C",
        trip_headsign: "Cordoaria",
        estimated_arrival_time: futureIso(18),
        scheduled_arrival_time: null,
        delay_minutes: 0,
        arrival_minutes: 18,
        status: "ON_TIME"
      },
      {
        route_short_name: "601",
        route_color: "#51a931",
        trip_headsign: "Cordoaria",
        estimated_arrival_time: futureIso(34),
        scheduled_arrival_time: null,
        delay_minutes: 5.5,
        arrival_minutes: 34,
        status: "DELAYED"
      },
      {
        route_short_name: "508",
        route_color: "#F5D24C",
        trip_headsign: "Cabo do Mundo",
        estimated_arrival_time: null,
        scheduled_arrival_time: futureIso(74),
        delay_minutes: null,
        arrival_minutes: 74,
        status: "SCHEDULED"
      }
    ]
  };
}
