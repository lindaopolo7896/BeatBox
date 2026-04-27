export async function fetchPlayLists() {
  const response = await fetch("/api/chart/0/playlists");

  if (!response.ok) {
    throw new Error("Failed to fetch playlists ");
  }

  return response.json();
}
