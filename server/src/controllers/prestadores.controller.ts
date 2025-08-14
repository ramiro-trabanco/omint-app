import { Router } from "express";
import { listPrestadores } from "../services";

const router = Router();

// Lista prestadores para el component Prestadores del front
router.get("/prestadores", (req, res) => {
    res.json(listPrestadores());
});

export default router;