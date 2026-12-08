import { useCallback, useState } from "react";
import { debounce, groupBy, reverse, sortBy } from "lodash-es";
import ProductCard from "../components/ProductCard";
import products, { categories } from "../data/products";

export default function Menu() {
  const [query, setQuery] = useState("");
  const [input, setInput] = useState("");
  const [category, setCategory] = useState("alla");
  const [sort, setSort] = useState("popular");

  const updateQuery = useCallback(
    debounce((q) => setQuery(q), 250),
    [],
  );

  let filtered = products.filter(
    (p) =>
      (category === "alla" || p.category === category) &&
      (p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.description.toLowerCase().includes(query.toLowerCase())),
  );

  if (sort === "price-asc") filtered = sortBy(filtered, "price");
  if (sort === "price-desc") filtered = reverse(sortBy(filtered, "price"));
  if (sort === "popular")
    filtered = sortBy(filtered, (p) => (p.popular ? 0 : 1));

  const grouped = groupBy(filtered, "category");

  return (
    <div className="page">
      <h1 className="page-title">Vår meny</h1>

      <p className="muted">
        Allt bakas på plats varje morgon. Fråga personalen om allergener.
      </p>

      <div className="filters">
        <label htmlFor="menu-search" className="visually-hidden">
          Sök bland bakverk och drycker
        </label>

        <input
          id="menu-search"
          type="search"
          className="search"
          placeholder="Sök bland bakverk och drycker..."
          value={input}
          onChange={(e) => {
            setInput(e.target.value);
            updateQuery(e.target.value);
          }}
        />

        <label htmlFor="menu-sort" className="visually-hidden">
          Sortera produkter
        </label>

        <select
          id="menu-sort"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="popular">Populärast</option>
          <option value="price-asc">Pris: lägst först</option>
          <option value="price-desc">Pris: högst först</option>
        </select>
      </div>

      <div className="chips" role="group" aria-label="Filtrera efter kategori">
        {["alla", ...Object.keys(categories)].map((c) => (
          <button
            key={c}
            type="button"
            className={`chip ${category === c ? "chip-active" : ""}`}
            aria-pressed={category === c}
            onClick={() => setCategory(c)}
          >
            {c === "alla" ? "Alla" : categories[c]}
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p role="status">Inga produkter matchade din sökning.</p>
      )}

      {Object.keys(grouped).map((cat) => (
        <section key={cat} className="menu-group">
          <h2>{categories[cat]}</h2>

          <div className="grid">
            {grouped[cat].map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
