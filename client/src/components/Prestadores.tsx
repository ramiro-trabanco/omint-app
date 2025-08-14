import { useEffect, useState } from 'react';

interface Prestador {
    id: number;
    name: string;
}

interface Props {
    onSelect: (id: string) => void;
}

export default function Prestadores({ onSelect }: Props) {
    const [prestadores, setPrestadores] = useState<Prestador[]>([]);
    const [selectedId, setSelectedId] = useState("");

    useEffect(() => {
        fetch('http://localhost:3000/api/prestadores')
            .then(res => res.json())
            .then(data => setPrestadores(data));
    }, []);


    function handleChange(e: React.ChangeEvent<HTMLSelectElement>) {
        setSelectedId(e.target.value);
        onSelect(e.target.value);
    }

    return (

        <div className={"select-prestadores"}>
            <label >Seleccionar Prestador:</label>
            <select value={selectedId} onChange={handleChange}>
                <option value=""></option>
                {prestadores.map((p) => (
                    <option key={p.id} value={p.id}>
                        {p.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
