export async function processFileUpload(prestadorId: string, file: File) {
    const formData = new FormData();
    formData.append("archivo", file);

    const res = await fetch(`http://localhost:3000/api/procesar/${prestadorId}`, {
        method: "POST",
        body: formData,
    });

    if (!res.ok) throw new Error("Error del servidor");

    return res.json();
}
