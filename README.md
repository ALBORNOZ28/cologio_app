# 🎓 Aplicación de Gestión de Alumnos y Notas (Backend API REST + Frontend)

Este proyecto implementa un sistema básico de gestión para el registro de notas de alumnos. Utiliza un backend desarrollado en **Node.js con Express** para manejar las operaciones CRUD (Crear, Leer, Actualizar, Eliminar) a través de una API REST, y un frontend simple basado en **HTML, CSS y Vanilla JavaScript** para interactuar con dicha API.

---

## ✨ Características Principales

* **Backend (API REST):** Desarrollado con Node.js y Express, utiliza un array en memoria como "base de datos" temporal.
* **Frontend (colegio.html):** Interfaz web para ingresar, listar, editar y eliminar registros.
* **CRUD Completo:** Soporte para los métodos HTTP: POST, GET, PUT y DELETE.
* **Cálculo Automático:** El sistema calcula el promedio de las tres notas (`nota1`, `nota2`, `nota3`) y determina el `estado` del alumno (Aprobado o Desaprobado) automáticamente (se asume **11** como nota mínima aprobatoria).
* **Registros Iniciales:** Al iniciar la aplicación, si no hay registros, el frontend crea automáticamente **5 registros de ejemplo** usando el endpoint POST.

---

## 🛠️ Estructura del Proyecto
colegio-app/├── node_modules/├── index.js            # PUNTO DE ENTRADA del Backend (servidor Express)├── colegio.html        # Frontend (Interfaz de usuario)├── package.json└── README.md           # Archivo de documentación (este archivo)
---

## ⚙️ Requisitos y Pasos de Instalación

### Paso 1: Requisitos
Asegúrate de tener instalado **Node.js y npm**.

### Paso 2: Inicialización y Dependencias (Terminal)
Abre la terminal en la carpeta de tu proyecto y ejecuta los siguientes comandos:

```bash
# 1. Inicializa el proyecto Node.js
npm init -y

# 2. Instala Express, body-parser (para JSON) y CORS (para conexión frontend-backend)
npm install express body-parser cors
Paso 3: EjecuciónIniciar Backend (Terminal):Bashnode index.js
Verás: 🚀 Servidor backend escuchando en http://localhost:3000Abrir Frontend (Navegador):Abre el archivo colegio.html directamente en tu navegador web.🚀 Endpoints de la API (Backend: index.js)Todos los endpoints usan la ruta base: http://localhost:3000/alumnos.MétodoRutaDescripciónPOST/alumnosCrear un nuevo alumno (Requiere JSON en el Body).GET/alumnosListar todos los alumnos.GET/alumnos/:cod_alumnoObtener un alumno específico (por su código).PUT/alumnos/:cod_alumnoActualizar un registro existente (por su código).DELETE/alumnos/:cod_alumnoEliminar un alumno (por su código).