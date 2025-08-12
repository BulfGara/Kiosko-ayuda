// ============================
// Importación de dependencias
// ============================
const express = require('express');  // Framework web para crear el servidor HTTP
const cors = require('cors');        // Middleware para permitir peticiones desde otros orígenes

// ============================
// Inicialización de la app
// ============================
const app = express();   // Crea la aplicación Express
const port = 8080;       // Define el puerto donde escuchará el servidor

// ============================
// Configuración de CORS
// ============================
// Permite que el frontend (por ejemplo, tu Live Server en VS Code) se comunique con este backend
app.use(cors({
  origin: 'http://127.0.0.1:5500', // Origen permitido (puede cambiarse a 'http://localhost:5500' si es necesario)
  methods: ['GET', 'POST'],        // Métodos HTTP que se permiten
  credentials: true                // Permite el uso de cookies/autenticación si es necesario
}));

// ============================
// Middleware para procesar JSON
// ============================
// Esto permite que Express interprete correctamente el cuerpo de las peticiones en formato JSON
app.use(express.json());

// ============================
// Ruta de prueba: POST /api/radicado
// ============================
// - Recibe un número de radicado desde el frontend
// - Devuelve una respuesta simulada como si fuera una consulta real
app.post('/api/radicado', (req, res) => {
  // Extrae el "radicado" del cuerpo de la petición
  const { radicado } = req.body;

  // Si no se envía el radicado, responde con error 400
  if (!radicado) {
    return res.status(400).json({ error: "Falta el número de radicado" });
  }

  // Simulación de respuesta exitosa
  // Aquí en un sistema real, consultarías una base de datos y devolverías datos reales
  res.json({
    request: true,
    id_radicado: radicado,
    radicado_fecha: "2025-07-24",
    tipo_documental: "Respuesta PQRS",
    radicado_asunto: "Consulta de factura",
    personas_nombre: "Juan",
    personas_apellidos: "Pérez",
    personas_email: "juan@example.com",
    ciudad: "Bogotá",
    departamento: "Cundinamarca",
    ruta_archivo: "https://example.com/documento.pdf"
  });
});

// ============================
// Inicio del servidor
// ============================
// Hace que el servidor escuche en el puerto definido (8080)
app.listen(port, () => {
  console.log(`Servidor backend escuchando en http://localhost:${port}`);
});
