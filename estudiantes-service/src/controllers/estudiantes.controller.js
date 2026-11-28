const repo = require('../repositories/estudiantes.repository');

const CAMPOS = ['codigo', 'nombres', 'apellidos', 'correo', 'carrera'];
const faltantes = (body) => CAMPOS.filter((c) => !body[c]);

exports.crear = async (req, res) => {
  const f = faltantes(req.body);
  if (f.length) return res.status(400).json({ error: `Faltan campos: ${f.join(', ')}` });
  try {
    res.status(201).json(await repo.crear(req.body));
  } catch (e) {
    if (e.code === '23505') return res.status(409).json({ error: 'Código o correo ya registrado' });
    res.status(500).json({ error: 'Error interno' });
  }
};

exports.listar = async (req, res) => res.json(await repo.listar());

exports.obtener = async (req, res) => {
  const est = await repo.obtener(req.params.id);
  if (!est) return res.status(404).json({ error: 'Estudiante no encontrado' });
  res.json(est);
};

exports.actualizar = async (req, res) => {
  const f = faltantes(req.body);
  if (f.length) return res.status(400).json({ error: `Faltan campos: ${f.join(', ')}` });
  const est = await repo.actualizar(req.params.id, req.body);
  if (!est) return res.status(404).json({ error: 'Estudiante no encontrado' });
  res.json(est);
};

exports.eliminar = async (req, res) => {
  const n = await repo.eliminar(req.params.id);
  if (!n) return res.status(404).json({ error: 'Estudiante no encontrado' });
  res.status(204).send();
};