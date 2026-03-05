const express = require('express'); // Framework para manejar rutas.
const fs = require('fs'); // Módulo para lectura y escritura de archivos.
const path = require('path'); // Module para el manejo de rutas.
const router = express.Router(); // Creamos un router de Express.

const dataPath = path.join(__dirname, '../data/contacts.json'); // Ruta al archivo JSON que almacena los contactos.

// Obtener todos los contactos
router.get('/', (req, res) => {
  let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8')); // Leemos y parseamos el archivo JSON.
  res.json(contacts); // Enviamos los contactos como respuesta.
});

// Agregar un nuevo contacto
router.post('/', (req, res) => {
  const newContact = req.body; // Obtenemos el nuevo contacto del cuerpo de la solicitud.
  const contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8')); // Leemos los contactos existentes.
  contacts.push(newContact); // Agregamos el nuevo contacto.
  fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2)); // Guardamos los cambios en el archivo.
  res.json({ message: 'Contacto agregado', contacts: newContact }); // Respondemos con un mensaje de éxito.
});

// Actualizar un contacto existente
router.put('/:id', (req, res) => {
  const { id } = req.params; // Obtenemos el ID del contacto desde los parámetros de la URL.
  const updatedContact = req.body; // Obtenemos los nuevos datos del contacto.
  let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8')); // Leemos los contactos existentes.
  contacts = contacts.map(contact => (contact.id === updatedContact.id) ? updatedContact : contact); // Actualizamos el contacto correspondiente.
  fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2)); // Guardamos los cambios.
  res.json({ message: 'Contacto actualizado', contact: updatedContact }); // Respondemos con un mensaje de éxito.
});

// Eliminar un contacto
router.delete('/:id', (req, res) => {
  const { id } = req.params; // Obtenemos el ID del contacto desde los parámetros de la URL.
  let contacts = JSON.parse(fs.readFileSync(dataPath, 'utf-8')); // Leemos los contactos existentes.
  contacts = contacts.filter(contact => contact.id !== id); // Eliminamos el contacto con el ID especificado.
  fs.writeFileSync(dataPath, JSON.stringify(contacts, null, 2)); // Guardamos los cambios en el archivo JSON.
  res.json({ message: 'Contacto eliminado' }); // Respondemos con un mensaje de éxito.
});

module.exports = router; // Exportamos el router para usarlo en index.js.
