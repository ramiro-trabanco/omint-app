# omint-app

## 📘 Introducción

Hace 11 años que trabajo como Liquidador de Prestaciones Médicas en Grupo Omint.  
Desde chico me apasionan las computadoras, la informática y la tecnología. Por curiosidad, hace unos años completé la carrera de Full Stack Developer en CoderHouse.

Un día normal de trabajo, me di cuenta de que podía aplicar lo que había aprendido para automatizar una parte del trabajo que hacía todos los días. Ese mismo día, en mi tiempo libre, empecé a desarrollar una aplicación: su objetivo era recibir distintos archivos `.txt` y, usando expresiones regulares, devolverlo en el formato exacto que necesitaba para procesarlo.

Lo que comenzó como una pequeña idea, con el tiempo se convirtió en una herramienta que hoy no solo uso yo, sino también varios de mis compañeros.

Comparto aquí la última versión, hecha con la experiencia y el conocimiento que fui adquiriendo desde aquella primera idea.

---

## 🛠 Tecnologías utilizadas

### Backend
- **Node.js**
- **Express**
- **TypeScript**

### Frontend
- **React**
- **Vite**
- **TypeScript**

---

## ⚙️ Funcionalidad

- Cargar un archivo `.txt` de un prestador.
- Seleccionar el prestador desde un menú desplegable dinámico.
- Procesar el archivo según la lógica específica de cada prestador.
- Descargar un nuevo `.txt` con el formato correcto para procesar automáticamente en otro sistema.

---

## 🚀 Instalación

1. **Clonar el repositorio:**
```bash
git clone https://github.com/ramiro-trabanco/omint-app.git
```

2. **Instalar dependencias del backend:**
```bash
cd server
npm install
```

3. **Instalar dependencias del frontend:**
```bash
cd client
npm install
```

4. **Levantar el backend:**
```bash
cd server
npm run dev
```

5. **Levantar el frontend:**
```bash
cd ../client
npm run dev
```

---

## 💻 Uso

1. Abrir el navegador en [http://localhost:5173](http://localhost:5173)
2. Seleccionar el prestador desde la lista desplegable.
3. Cargar el archivo `.txt` original.
4. Descargar el archivo `.txt` procesado.
