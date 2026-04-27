import { fetchBaseUrl } from "./BaseApi";

export async function fetchTracks() {
  return fetchBaseUrl("/api/chart/0/tracks");
}
