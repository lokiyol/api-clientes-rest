const express = require('express');
const conexion = require('./db/conexion');

const rutaClientes = require('./routes/clientes');

const app = express();

app.use(express.json());

app.use("/", rutaClientes);

app.listen(3000, () => {
    console.log('Servidor iniciado en el puerto 3000');

});  
