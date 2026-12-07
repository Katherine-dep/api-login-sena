const express = require('express');
const router = express.Router();
const Usuario = require('../models/Usuario');

//1.Servicio de registro (Método POST)
//Ruta: http://Localhost:3000/api/registro
router.post('/registro', async (req, res)=> {
    try {
        //Extraemos usuario y password del cuerpo de la petición (JSON)
        const {usuario, password} = req.body;

        //Validación: verificar que ambos campos vengan llenos
        if (!usuario || !password) {
            return res.status(400).json({mensaje: 'por favor ingrese usuario y contraseña'});
        }
        //Validación: verificar si el usuario ya existe en la base de datos
        const usuarioExiste = await Usuario.findOne({usuario});
        if (usuarioExiste) {
            return res.status(400).json({mensaje: 'El usuario ya se encuentra registrado'});
        }
        //Creamos y guardamos el nuevo usuario en MongoDB
        const nuevoUsuario = new Usuario({usuario, password });
        await nuevoUsuario.save();

        res.status(201).json({mensaje: 'Usuario registrado exitosamente'});

    } catch (error) {
        res.status(500).json({mensaje:'Error en el servidor al registrar', error});
    }
});

//2 Servicio de inicio de sesión (metodo POST)
//Ruta: http://Localhost:3000/api/login

router.post('/login', async (req, res)=> {
    try{
        //Extraemos los datos enviados por el cliente
        const { usuario, password } = req.body;

        //Validación: verificar que no vengan campos vacios
        if (!usuario || !password) {
            return res.status(400).json({mensaje: 'Debe ingresar usuario y contraseña'});
        }

        //Buscamos el usuario en la base de datos 
        const usuarioEncontrado = await Usuario.findOne({ usuario });

        //Verificamos si el usuario existe y si la contraseña coincide 
        if (!usuarioEncontrado || usuarioEncontrado.password !== password) {
            return res.status(401).json({ mensaje: 'error en la autenticación: usuario o contraseña incorrectos'});
        }
        //Si todo coincide, devolvemos el mensaje satisfactorio solicitado
        res.status(200).json({mensaje: 'Autenticación satisfactoria'});

    } catch (error){
        res.status(500).json({mensaje: 'Error en el servidor al iniciar sesión', error});
    }
});
module.exports = router;