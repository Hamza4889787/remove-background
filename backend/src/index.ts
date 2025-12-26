import express from "express";
import dotenv from "dotenv";
import cors from 'cors';
import path from "path";
import bgRoutes from "./routes/bgRoutes";
// const bodyParser = require("body-parser");
// const pdfRoutes = require("./routes/pdfRoutes");

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "*",
  })
);
app.use(express.json());
// app.use(bodyParser.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));
 
app.use("/api/bg", bgRoutes);
// app.use("/api/convert", pdfRoutes);

app.listen(5000, () => console.log("Server running on 5000"));
