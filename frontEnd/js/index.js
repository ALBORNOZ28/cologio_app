// index.js (Punto de entrada del servidor)
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// MIDDLEWARE
app.use(cors());
app.use(bodyParser.json());

// Base de datos en memoria (Array de objetos)
let alumnos = []; 

// ... (Todas las funciones auxiliares y endpoints POST, GET, PUT, DELETE van aquí) ...

// **INICIO DEL SERVIDOR**
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend escuchando en http://localhost:${PORT}`);
});