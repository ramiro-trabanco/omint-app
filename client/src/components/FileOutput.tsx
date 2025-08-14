import { useState } from "react";
import { processFileUpload } from "../services/fileProcessorService.ts";

interface Props {
    prestadorId: string;
    file: File | null;
}

function FileOutput({ prestadorId, file }: Props) {
    const [downloadPath, setDownloadPath] = useState("");
    const [error, setError] = useState("");

    async function handleProcessClick() {
        setError("");
        if (!prestadorId) {
            setError("Debe seleccionar un prestador.");
            return;
        }
        if (!file) {
            setError("Debe seleccionar un archivo.");
            return;
        }

        try {
            const res = await processFileUpload(prestadorId, file);

            if (res.success) {
                setDownloadPath(res.downloadPath);
            } else {
                setError(res.error || `Error desconocido. ${res.error}`);
            }
        } catch (e) {
            setError(`Error enviando archivo. ${e}`);
        }
    }

    if (!file) return null;

    return (
        <div className="file-output">
                <button onClick={handleProcessClick}>
                    Procesar
                </button>
            {error && <p style={{ color: "red" }}>{error}</p>}
            {downloadPath && (
                <p>
                    Archivo listo:{" "}
                    <a href={downloadPath} download target="_blank" rel="noreferrer">
                        Descargar
                    </a>
                </p>
            )}
        </div>
    );
}

export default FileOutput;
