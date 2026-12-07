const mongoose = require('mongoose');
//Definimos el esquema (estructura) que tendra cada usuario en la base de datos
const UsuarioSchema = new mongoose.Schema({usuario:{
    type: String,
    required: true, // Es obligatorio enviar al usuario
    unique:true //No permite usuarios duplicados
},
password: {
    type: String,
    required: true // Es obligatorio enviar la contraseña 
}
});
//Exportamos el modelo para usarlo en las rutas
module.exports = mongoose.model('Usuario', UsuarioSchema);