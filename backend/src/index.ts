import express from "express";
import cors from "cors";
import { analyzeRouter } from "./routes/analyze.js";

const app = express();

app.use(cors());
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

app.get("/api/healthz", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", analyzeRouter);

const port = Number(process.env.PORT ?? 3001);

app.listen(port, () => {
  console.log(`🚀 Server listening on port ${port}`);
});
