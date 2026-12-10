const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

// Permite solicitudes desde el frontend.
// Para este prototipo, CORS acepta solicitudes de cualquier origen.
app.use(cors());

// Datos de prueba
const productos = [
  {
    id: 1,
    nombre: "Laptop",
    categoria: "Tecnología",
  },
  {
    id: 2,
    nombre: "Teléfono",
    categoria: "Tecnología",
  },
  {
    id: 3,
    nombre: "Camisa",
    categoria: "Ropa",
  },
  {
    id: 4,
    nombre: "Pantalón",
    categoria: "Ropa",
  },
  {
    id: 5,
    nombre: "Café",
    categoria: "Alimentos",
  },
  {
    id: 6,
    nombre: "Chocolate",
    categoria: "Alimentos",
  },
];

// Endpoint de búsqueda:
// GET /api/buscar
// GET /api/buscar?q=laptop
app.get("/api/buscar", (req, res) => {
  const textoBusqueda = (req.query.q || "").toString().trim().toLowerCase();

  if (!textoBusqueda) {
    return res.json(productos);
  }

  const resultados = productos.filter((producto) => {
    const nombre = producto.nombre.toLowerCase();
    const categoria = producto.categoria.toLowerCase();

    return (
      nombre.includes(textoBusqueda) ||
      categoria.includes(textoBusqueda)
    );
  });

  return res.json(resultados);
});

app.listen(PORT, () => {
  console.log(`Backend ejecutándose en http://localhost:${PORT}`);
});