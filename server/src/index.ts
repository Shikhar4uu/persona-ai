import "dotenv/config";
import express from "express";
import cors from "cors";
import { chatRouter } from "./routes/chat";   

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));
app.use("/api", chatRouter);                   
 
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Server on :${PORT}`));