import { fetchBaseUrl } from "./BaseApi";

export function fetchAlbums() {
  return fetchBaseUrl("/api/chart/0/albums");
}
