import express from "express";
import cors from "cors";
import predictionRoutes from "./routes/predictions.js";

const app = express();

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.use("/api/predictions", predictionRoutes);

app.get("/api/health", (req, res) => {
  res.json({ status: "OK" });
});

app.listen(5000, () => {
  console.log("✅ Backend running on http://localhost:5000");
});
