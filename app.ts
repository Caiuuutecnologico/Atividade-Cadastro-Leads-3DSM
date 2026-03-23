import express from "express";
import path from "path";
import leadRoutes from "./src/routes/leadRoutes";

const app = express();

app.use(express.json());

app.use(express.static(path.join(__dirname, "./public")));

app.use("/leads", leadRoutes);

app.get("/", (_, res) => {
  res.sendFile(path.join(__dirname, "./public/index.html"));
});

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});