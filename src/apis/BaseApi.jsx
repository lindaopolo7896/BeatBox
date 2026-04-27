export async function fetchBaseUrl(path) {
  const response = await fetch(`${path}`);
  if (!response.ok) {
    throw new Error("Failed to fetch");
  }

  return response.json();
}
