import { useState } from "react";

interface Props {
    onFileChange: (file: File | null) => void;
}

function FileInput({ onFileChange }: Props) {
    const [fileName, setFileName] = useState("");

    function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
        const file = e.target.files && e.target.files[0];
        if (!file) {
            setFileName("");
            onFileChange(null);
            return;
        }
        setFileName(file.name);
        onFileChange(file);
    }

    return (
        <div className="file-input">
            <label>Seleccionar archivo:</label>
            <input type="file" accept=".txt" onChange={handleFileChange} />
            {fileName && <p>Archivo seleccionado: {fileName}</p>}
        </div>
    );
}

export default FileInput;