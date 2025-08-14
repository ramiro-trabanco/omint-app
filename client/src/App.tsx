import Prestadores from "./components/Prestadores.tsx";
import Title from "./components/Title.tsx";
import FileOutput from "./components/FileOutput.tsx";
import FileInput from "./components/FileInput.tsx";
import Footer from "./components/Footer.tsx";
import {useState} from "react";

function App() {
    const [prestadorId, setPrestadorId] = useState("");
    const [file, setFile] = useState<File | null>(null);

    return (
        <div>
            <Title/>
            <Prestadores onSelect={setPrestadorId}/>
            <FileInput onFileChange={setFile}/>
            <FileOutput prestadorId={prestadorId} file={file}/>
            <Footer/>
        </div>
    );
}

export default App;
