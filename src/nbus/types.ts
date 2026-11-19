export type NbusLocale = "en" | "pt";

export interface StopSummary {
  stop_id: string;
  stop_code: string;
  stop_name: string;
  zone_id: string;
  stop_lat?: number;
  stop_lon?: number;
}

export interface Arrival {
  route_short_name: string;
  route_color?: string;
  route_text_color?: string;
  trip_headsign: string;
  estimated_arrival_time: string | null;
  scheduled_arrival_time: string | null;
  delay_minutes: number | null;
  arrival_minutes: number | null;
  status: string;
  vehicle_id?: string | null;
  trip_id?: string;
}

export interface StopRealtime {
  stop_id: string;
  stop_name: string;
  arrivals: Arrival[];
  last_updated: string | null;
  data_source: string | null;
}

export interface SavedStop {
  code: string;
  name: string;
}
