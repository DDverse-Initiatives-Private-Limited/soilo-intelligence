// The public catalogue is shared with the website and CRM. No staff credentials
// or copied price table are shipped to Ground Intelligence.
export async function GET(request: Request) {
  const incoming = new URL(request.url);
  const q = new URLSearchParams();
  for (const key of [
    "country",
    "currency",
    "q",
    "crop",
    "conditions",
    "stage",
    "mode",
  ]) {
    const value = incoming.searchParams.get(key);
    if (value && value.length <= 200) q.set(key, value);
  }
  q.set("origin", "ground_intelligence");
  try {
    const upstream = await fetch(
      "https://www.soilo.in/api/shop/intelligence?" + q,
      { cache: "no-store", signal: AbortSignal.timeout(10000) },
    );
    return Response.json(await upstream.json(), {
      status: upstream.status,
      headers: { "Cache-Control": "private, no-store" },
    });
  } catch {
    return Response.json(
      { error: "The product catalogue is temporarily unavailable." },
      { status: 503 },
    );
  }
}
