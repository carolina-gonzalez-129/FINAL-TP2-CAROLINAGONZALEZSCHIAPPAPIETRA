import express from "express";
import dronesRouter from "./src/routes/drones.routes.js";
import zonasRouter from "./src/routes/zonas.routes.js";

const app = express();
const PORT = 8080;

app.use(express.json());

app.use("/drones", dronesRouter);
app.use("/zonas", zonasRouter);

// JSON mal formado en el body -> se trata como validación fallida
app.use((err, req, res, next) => {
  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ guardado: false });
  }
  res.status(500).json({ error: "Error interno del servidor" });
});

app.listen(PORT, () => console.log(`Servidor escuchando en http://localhost:${PORT}`));
