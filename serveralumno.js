// serveralumno.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors'); // Para permitir peticiones desde el frontend (colegio.html)

const app = express();
const PORT = 3000;

// MIDDLEWARE
app.use(cors()); // Permite el acceso CORS
app.use(bodyParser.json()); // Permite parsear JSON en el cuerpo de la petición

// Base de datos en memoria (Array de objetos)
let alumnos = [
    // Se insertarán los 5 iniciales desde el frontend
];

// Función auxiliar para calcular el estado
function calcularEstado(nota1, nota2, nota3) {
    const promedio = Math.round((nota1 + nota2 + nota3) / 3);
    const estado = promedio >= 11 ? 'Aprobado' : 'Desaprobado';
    return { promedio, estado };
}

// --- ENDPOINTS (API REST) ---

/**
 * 📥 POST /alumnos
 * Crea un nuevo registro de alumno.
 */
app.post('/alumnos', (req, res) => {
    const nuevoAlumno = req.body;

    // Validación básica: El código de alumno es obligatorio
    if (!nuevoAlumno.cod_alumno) {
        return res.status(400).json({ message: 'El código de alumno es obligatorio.' });
    }

    // Comprobar si el alumno ya existe
    const existe = alumnos.some(a => a.cod_alumno === nuevoAlumno.cod_alumno);
    if (existe) {
        return res.status(409).json({ message: `El alumno con código ${nuevoAlumno.cod_alumno} ya existe.` });
    }
    
    // Asegurar que las notas sean números
    nuevoAlumno.nota1 = parseInt(nuevoAlumno.nota1);
    nuevoAlumno.nota2 = parseInt(nuevoAlumno.nota2);
    nuevoAlumno.nota3 = parseInt(nuevoAlumno.nota3);

    // Calcular estado y promedio (aunque el frontend lo hace, el backend también debe hacerlo)
    const { promedio, estado } = calcularEstado(nuevoAlumno.nota1, nuevoAlumno.nota2, nuevoAlumno.nota3);

    // Añadir el promedio y el estado al objeto para guardarlo
    alumnos.push({ ...nuevoAlumno, promedio, estado });
    
    console.log(`POST: Alumno ${nuevoAlumno.cod_alumno} agregado.`);
    res.status(201).json({ ...nuevoAlumno, promedio, estado, message: 'Alumno creado' });
});

/**
 * 📤 GET /alumnos
 * Obtiene la lista de todos los alumnos.
 */
app.get('/alumnos', (req, res) => {
    // Se retorna la lista completa
    res.status(200).json(alumnos);
});

/**
 * 🔎 GET /alumnos/:cod_alumno
 * Obtiene un alumno por su código.
 */
app.get('/alumnos/:cod_alumno', (req, res) => {
    const { cod_alumno } = req.params;
    const alumno = alumnos.find(a => a.cod_alumno === cod_alumno);

    if (alumno) {
        res.status(200).json(alumno);
    } else {
        res.status(404).json({ message: `Alumno con código ${cod_alumno} no encontrado.` });
    }
});

/**
 * ✏️ PUT /alumnos/:cod_alumno
 * Actualiza un registro de alumno.
 */
app.put('/alumnos/:cod_alumno', (req, res) => {
    const { cod_alumno } = req.params;
    const datosActualizados = req.body;
    const index = alumnos.findIndex(a => a.cod_alumno === cod_alumno);

    if (index !== -1) {
        // Asegurar que las notas sean números
        datosActualizados.nota1 = parseInt(datosActualizados.nota1);
        datosActualizados.nota2 = parseInt(datosActualizados.nota2);
        datosActualizados.nota3 = parseInt(datosActualizados.nota3);
        
        // Calcular estado y promedio
        const { promedio, estado } = calcularEstado(datosActualizados.nota1, datosActualizados.nota2, datosActualizados.nota3);

        // Actualizar el registro, manteniendo el mismo código (por seguridad)
        alumnos[index] = { 
            ...datosActualizados, // Nuevos datos (incluyendo posible cambio de nombre, curso, etc.)
            cod_alumno: cod_alumno, // Asegura que el código no cambie
            promedio,
            estado
        };
        
        console.log(`PUT: Alumno ${cod_alumno} actualizado.`);
        res.status(200).json(alumnos[index]);
    } else {
        res.status(404).json({ message: `Alumno con código ${cod_alumno} no encontrado.` });
    }
});

/**
 * 🗑️ DELETE /alumnos/:cod_alumno
 * Elimina un registro de alumno.
 */
app.delete('/alumnos/:cod_alumno', (req, res) => {
    const { cod_alumno } = req.params;
    const initialLength = alumnos.length;
    
    // Filtramos para crear un nuevo array sin el alumno a eliminar
    alumnos = alumnos.filter(a => a.cod_alumno !== cod_alumno);

    if (alumnos.length < initialLength) {
        console.log(`DELETE: Alumno ${cod_alumno} eliminado.`);
        res.status(204).send(); // 204 No Content (Éxito sin contenido)
    } else {
        res.status(404).json({ message: `Alumno con código ${cod_alumno} no encontrado.` });
    }
});

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`🚀 Servidor backend escuchando en http://localhost:${PORT}`);
    console.log(`La aplicación de colegio está en: file:///path/to/colegio.html`);
});