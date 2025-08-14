import express from "express";
import cors from "cors";
import processFileRouter from "./controllers/processFile.controller";
import prestadoresRouter from "./controllers/prestadores.controller";
import dotenv from "dotenv";
import { DOWNLOAD_PATH } from "./utils/constants"


dotenv.config();
const PORT = process.env.PORT;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", processFileRouter);
app.use("/api", prestadoresRouter);
app.use("/downloads", express.static(DOWNLOAD_PATH));


app.listen(PORT, () => console.log(`Server en http://localhost:${PORT}`));