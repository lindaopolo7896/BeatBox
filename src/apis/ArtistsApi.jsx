import { fetchBaseUrl } from "./BaseApi";

export async function fetchArtists() {
  return fetchBaseUrl("/api/chart/0/artists");
}
