// Importamos las dependencias principales
const express = require('express'); // Framework para manejar solicitudes y rutas.
const cors = require('cors'); // Middleware para permitir solicitudes entre dominios.
const path = require('path'); // Module de Node.js para el manejo de rutas.
const router = require('./routes/contacts'); // Importamos las rutas de contactos.

const app = express() // Creamos la aplicación Express.
const PORT = process.env.PORT || 3000; // Usamos el puerto definido en las variables de entorno o el puerto 3000.

// Middleware
app.use(cors()); // Habilitamos CORS para que el frontend pueda comunicarse con este servidor.
app.use(express.json()); // Habilitamos la lectura de datos en formato JSON.

// Servir archivos estáticos (Frontend)
app.use(express.static(path.join(__dirname, '../public'))); // Configuramos la carpeta 'public' para servir archivos estáticos (HTML, CSS, JS).

// Rutas
app.use('/routes/contacts', router); // Todas las rutas que comienzan con '/routes/contacts' serán manejadas en el archivo 'contacts.js'.

// Ruta para cualquier otra solicitud (Fallback)
app.use((req, res) => {
  res.sendFile(path.join(__dirname, '../public/index.html')); // Cualquier ruta no especificada sirve el Frontend.
});

// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
