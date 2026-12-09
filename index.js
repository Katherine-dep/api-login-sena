index.js completo:
const express = require('express');
const mongoose = require ('mongoose');
const authRoutes = require('./routes/auth');

const app = express();
const PORT = 3000;

//Middleware para que Express entienda datos en formato JSON
app.use(express.json());

//Conexión a la base de datos local local de MongoDB (se creara automaticamente la BD "sena_api")
mongoose.connect('mongodb://localhost:27017/sena_api')
.then(() => console.log('Conexión exitosa a MongoDB'))
.catch((err) => console.error('Error al conectar a MongoDB:', err));

//Conectamos nuestras rutas bajo el prefijo /api
app.use('/api', authRoutes);

//Iniciamos el servidor 
app.listen(PORT, () => {
    console.log(⁠ Servidor corriendo en http://localhost:${PORT} ⁠);
});
