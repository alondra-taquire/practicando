import { useEffect, useMemo, useState } from "react";

const API_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");

function App() {
  const [productos, setProductos] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const controlador = new AbortController();

    fetch(`${API_URL}/api/buscar`, {
      signal: controlador.signal,
    })
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error("No se pudo obtener la información");
        }

        return respuesta.json();
      })
      .then((datos) => {
        setProductos(datos);
      })
      .catch((errorCapturado) => {
        if (errorCapturado.name !== "AbortError") {
          setError(errorCapturado.message);
        }
      });

    return () => {
      controlador.abort();
    };
  }, []);

  const resultados = useMemo(() => {
    const texto = busqueda.trim().toLowerCase();

    if (!texto) {
      return productos;
    }

    return productos.filter((producto) => {
      const nombre = producto.nombre.toLowerCase();
      const categoria = producto.categoria.toLowerCase();

      return (
        nombre.includes(texto) ||
        categoria.includes(texto)
      );
    });
  }, [productos, busqueda]);

  return (
    <main>
      <h1>Buscador de productos</h1>

      <label htmlFor="busqueda">
        Buscar producto o categoría:
      </label>

      <input
        id="busqueda"
        type="text"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
        placeholder="Ejemplo: tecnología, ropa, café..."
      />

      {error && <p role="alert">{error}</p>}

      {!error && (
        <p>
          {resultados.length} resultado
          {resultados.length === 1 ? "" : "s"}
        </p>
      )}

      <section aria-label="Resultados">
        {resultados.map((producto) => (
          <article key={producto.id}>
            <h2>{producto.nombre}</h2>
            <p>Categoría: {producto.categoria}</p>
          </article>
        ))}
      </section>
    </main>
  );
}

export default App;