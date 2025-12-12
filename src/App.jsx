import { useEffect, useState } from "react";
import Header from "./components/Header";
import CountryCard from "./components/CountryCard";
import CountryModal from "./components/CountryModal";

<nav className="navbar navbar-dark px-3 mb-4">
  <span className="navbar-brand mb-0 h1">Explorador de Países</span>
</nav>

function App() {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [selected, setSelected] = useState(null);

  const [page, setPage] = useState(1);
  const perPage = 12;

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(
          "https://restcountries.com/v3.1/all?fields=name,flags,capital,currencies,languages,population"
        );
        const data = await res.json();
        setCountries(data);
      } catch (err) {
        console.error("Error cargando países:", err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const filtered = countries.filter((c) =>
    c.name?.common?.toLowerCase().includes(query.toLowerCase())
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sortBy === "name") {
      return a.name.common.localeCompare(b.name.common);
    } else if (sortBy === "population") {
      return a.population - b.population;
    }
    return 0;
  });

  const totalPages = Math.max(1, Math.ceil(sorted.length / perPage));
  const current = sorted.slice((page - 1) * perPage, page * perPage);

  useEffect(() => {
    if (page > totalPages) setPage(1);
  }, [totalPages]);

  return (
    <div className="container my-4">
      <Header
        query={query}
        setQuery={setQuery}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />

      <div className="my-3 d-flex justify-content-between align-items-center">
        <div>
          <small className="text-muted">Mostrando {sorted.length} países</small>
        </div>

        <nav aria-label="Page navigation example">
          <ul className="pagination mb-0">
            <li className={`page-item ${page === 1 ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
              >
                Anterior
              </button>
            </li>

            <li className="page-item disabled">
              <span className="page-link">
                {page} / {totalPages}
              </span>
            </li>

            <li className={`page-item ${page === totalPages ? "disabled" : ""}`}>
              <button
                className="page-link"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              >
                Siguiente
              </button>
            </li>
          </ul>
        </nav>
      </div>

      {loading ? (
        <div className="text-center py-5">Cargando países…</div>
      ) : (
        <div className="row">
          {current.map((country, idx) => (
            <div
              className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4"
              key={idx}
            >
              <CountryCard
                country={country}
                onOpen={() => setSelected(country)}
              />
            </div>
          ))}
        </div>
      )}

      {selected && (
        <CountryModal
          country={selected}
          onClose={() => setSelected(null)}
        />
      )}

      <footer className="footer-dark">
        <div>Datos de restcountries.com</div>
      </footer>

    </div>
  );
}

export default App;
