import express from "express";
import dotenv from "dotenv";

import usuariosRoutes from "./routes/usuarios.js";
import publicacionesRoutes from "./routes/publicaciones.js";
import comentariosRoutes from "./routes/comentarios.js";

dotenv.config();

const app = express();


app.use(express.json());


app.get("/", (req, res) => {
  res.send("¡Hola mundo!");
});

app.use("/api/usuarios", usuariosRoutes);
app.use("/api/publicaciones", publicacionesRoutes);
app.use("/api/comentarios", comentariosRoutes);


app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    status: "Error",
    message: err.message || "Error interno del servidor",
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});