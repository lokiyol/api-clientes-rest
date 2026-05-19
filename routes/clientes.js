const express = require("express");
const router = express.Router();

const conexion = require("../db/conexion");

router.get("/clientes", (req, res) => {

    const sql = "SELECT * FROM cliente";

    conexion.query(sql,(error, resultados) => {

        if (error) {
            console.log(error);

            return res.status(500).json({
                mensaje: "Error al obtener clientes"
            });
        }

        res.json(resultados);
    });

});

router.post("/clientes", (req, res) => {
    const { nombre, email, telefono } = req.body;

    const sql = `
        INSERT INTO cliente (nombre, email, telefono)
        VALUES (?, ?, ?)
    `;

    conexion.query(sql, [nombre, email, telefono], (error, resultados) => {

        if (error) {

            if (error.code === "ER_DUP_ENTRY") {
                return res.status(409).json({
                    mensaje: "El email ya está registrado"
                });
            }

            console.log(error);

            return res.status(500).json({
                mensaje: "Error al crear cliente"
            });
        }

        res.status(201).json({
            mensaje: "Cliente creado exitosamente",
            id: resultados.insertId
        });

    });

});

router.get("/clientes/:id", (req, res) => {

    const { id } = req.params;

    const sql = "SELECT * FROM cliente WHERE id_cliente = ?";

    conexion.query(sql, [id], (error, resultados) => {

        if (error) {
            console.log(error);

            return res.status(500).json({
                mensaje: "Error al obtener cliente"
            });
        }

        if (resultados.length === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.json(resultados[0]);

    });

});

router.put("/clientes/:id", (req, res) => {

    const { id } = req.params;
    const { nombre, email, telefono } = req.body;

    const sql = `
        UPDATE cliente
        SET nombre = ?, email = ?, telefono = ?
        WHERE id_cliente = ?
    `;

    conexion.query(
        sql,
        [nombre, email, telefono, id],
        (error, resultado) => {

            if (error) {

                if (error.code === "ER_DUP_ENTRY") {
                    return res.status(409).json({
                        mensaje: "El email ya está registrado"
                    });
                }

                console.log(error);

                return res.status(500).json({
                    mensaje: "Error al actualizar cliente"
                });
            }

            if (resultado.affectedRows === 0) {
                return res.status(404).json({
                    mensaje: "Cliente no encontrado"
                });
            }

            res.json({
                mensaje: "Cliente actualizado correctamente"
            });

        }
    );

});

router.delete("/clientes/:id", (req, res) => {

    const { id } = req.params;

    const sql = "DELETE FROM cliente WHERE id_cliente = ?";

    conexion.query(sql, [id], (error, resultado) => {

        if (error) {
            console.log(error);

            return res.status(500).json({
                mensaje: "Error al eliminar cliente"
            });
        }

        if (resultado.affectedRows === 0) {
            return res.status(404).json({
                mensaje: "Cliente no encontrado"
            });
        }

        res.json({
            mensaje: "Cliente eliminado correctamente"
        });

    });

});

module.exports = router;