const pool = require('../db');

exports.crear = async ({ codigo, nombres, apellidos, correo, carrera }) => {
  const { rows } = await pool.query(
    `INSERT INTO estudiantes (codigo, nombres, apellidos, correo, carrera)
     VALUES ($1,$2,$3,$4,$5) RETURNING *`,
    [codigo, nombres, apellidos, correo, carrera]
  );
  return rows[0];
};

exports.listar = async () =>
  (await pool.query('SELECT * FROM estudiantes ORDER BY id')).rows;

exports.obtener = async (id) =>
  (await pool.query('SELECT * FROM estudiantes WHERE id=$1', [id])).rows[0];

exports.actualizar = async (id, { codigo, nombres, apellidos, correo, carrera }) =>
  (await pool.query(
    `UPDATE estudiantes SET codigo=$1, nombres=$2, apellidos=$3, correo=$4, carrera=$5
     WHERE id=$6 RETURNING *`,
    [codigo, nombres, apellidos, correo, carrera, id]
  )).rows[0];

exports.eliminar = async (id) =>
  (await pool.query('DELETE FROM estudiantes WHERE id=$1 RETURNING id', [id])).rowCount;