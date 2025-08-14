// src/controllers/procesar.controller.ts
import { Router } from "express";
import multer from "multer";
import path from "path";
import { createPrestador } from "../services";

const router = Router();
const upload = multer({ dest: path.join(__dirname, "../../uploads/") });

// Recibe file, crea el prestador para aplicarle la lógica al file, y crea file nuevo con la lógica ya aplicada
router.post("/procesar/:prestadorId", upload.single("archivo"), async (req, res) => {
    try {
        const { prestadorId } = req.params;
        const file = req.file;

        if (!file) return res.status(400).json({ error: "Archivo no enviado" });

        const prestador = createPrestador(prestadorId);

        if (!prestador) return res.status(400).json({ error: "Prestador no encontrado" });

        const outputDir = path.join(__dirname, "../../downloads");
        const result = await prestador.createFile(file.path, outputDir, file.originalname);

        const host = req.protocol + "://" + req.get("host");
        const downloadUrl = `${host}/downloads/${path.basename(result.outputPath)}`;

        res.json({ success: true, downloadPath: downloadUrl });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Error procesando archivo" });
    }
});

export default router;
