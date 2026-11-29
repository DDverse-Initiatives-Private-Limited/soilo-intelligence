"use client";
import { useState } from "react";
type Product = {
  id: string;
  name: string;
  purchaseUrl: string;
  currency: string;
  taxAndShippingIncluded: boolean;
  variants: { id: string; name: string; price: number | null }[];
  why?: string;
  approvedInstructions?: string;
  approvedQuantity?: string;
};
export function FarmProducts() {
  const [country, setCountry] = useState(""),
    [currency, setCurrency] = useState("INR"),
    [query, setQuery] = useState(""),
    [items, setItems] = useState<Product[]>([]),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [loaded, setLoaded] = useState(false);
  async function load(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const r = await fetch(
        "/api/commerce?" +
          new URLSearchParams({ country, currency, q: query, mode: "browse" }),
        { cache: "no-store" },
      );
      const d = await r.json();
      if (!r.ok) throw Error(d.error ?? "Catalogue could not be loaded.");
      setItems(d.items);
      setLoaded(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Please retry.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="card-flat p-5 my-6">
      <h2 className="text-lg font-semibold text-1">
        Soilo Farm · live product catalogue
      </h2>
      <p className="mt-2 text-sm text-mute">
        Browse the current agricultural inputs catalogue. Soilo sells these
        products. Browsing a product is separate from an agronomic
        recommendation; follow verified labels and confirmed crop requirements.
      </p>
      <form onSubmit={load} className="mt-4 flex flex-wrap items-end gap-3">
        <label className="text-xs">
          Delivery country (ISO)
          <input
            required
            pattern="[A-Za-z]{2}"
            maxLength={2}
            value={country}
            onChange={(e) => setCountry(e.target.value.toUpperCase())}
            placeholder="IN"
            className="mt-2 block rounded-lg border p-3 bg-transparent"
          />
        </label>
        <label className="text-xs">
          Currency
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="mt-2 block rounded-lg border p-3 bg-transparent"
          >
            {["INR", "USD", "EUR", "AED"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="flex-1 text-xs">
          Product or requirement
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="mt-2 block w-full rounded-lg border p-3 bg-transparent"
            placeholder="Nitro, lure, trap…"
          />
        </label>
        <button disabled={busy} className="btn btn-primary min-h-11">
          {busy ? "Checking…" : "Browse products"}
        </button>
      </form>
      {error ? (
        <p role="alert" className="mt-4 text-sm">
          {error}
        </p>
      ) : null}
      <div className="mt-5 grid gap-4 md:grid-cols-2">
        {items.map((p) => (
          <article key={p.id} className="rounded-xl border p-4">
            <h3 className="font-semibold text-1">{p.name}</h3>
            <ul className="mt-3 space-y-2 text-xs text-mute">
              {p.variants.map((v) => (
                <li key={v.id}>
                  {v.name} ·{" "}
                  {v.price == null
                    ? "Price not configured"
                    : new Intl.NumberFormat("en", {
                        style: "currency",
                        currency: p.currency,
                      }).format(v.price)}
                </li>
              ))}
            </ul>
            {p.taxAndShippingIncluded ? (
              <p className="mt-3 text-xs text-mute">
                Domestic tax and shipping included.
              </p>
            ) : null}
            <a
              className="btn btn-primary mt-4"
              href={p.purchaseUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              View / buy at Soilo
            </a>
          </article>
        ))}
      </div>
      {loaded && !items.length ? (
        <p className="mt-4 text-sm text-mute">
          No approved direct-order products match this destination and query.
          Contact Soilo for assistance.
        </p>
      ) : null}
    </section>
  );
}
