const request = require('supertest');
const app = require('../src/app');
const pool = require('../src/db');

const base = {
  codigo: 'U2024001', nombres: 'Ana', apellidos: 'Pérez',
  correo: 'ana@xyz.edu', carrera: 'Ingeniería de Sistemas',
};

beforeEach(async () => { await pool.query('TRUNCATE estudiantes RESTART IDENTITY'); });
afterAll(async () => { await pool.end(); });

describe('API Estudiantes', () => {
  test('POST registra un estudiante', async () => {
    const res = await request(app).post('/api/v1/estudiantes').send(base);
    expect(res.status).toBe(201);
    expect(res.body.codigo).toBe('U2024001');
  });

  test('POST sin campos devuelve 400', async () => {
    const res = await request(app).post('/api/v1/estudiantes').send({});
    expect(res.status).toBe(400);
  });

  test('GET lista estudiantes', async () => {
    await request(app).post('/api/v1/estudiantes').send(base);
    const res = await request(app).get('/api/v1/estudiantes');
    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  test('GET por id inexistente devuelve 404', async () => {
    const res = await request(app).get('/api/v1/estudiantes/999');
    expect(res.status).toBe(404);
  });

  test('PUT actualiza un estudiante', async () => {
    const { body } = await request(app).post('/api/v1/estudiantes').send(base);
    const res = await request(app)
      .put(`/api/v1/estudiantes/${body.id}`)
      .send({ ...base, carrera: 'Medicina' });
    expect(res.status).toBe(200);
    expect(res.body.carrera).toBe('Medicina');
  });

  test('DELETE elimina un estudiante', async () => {
    const { body } = await request(app).post('/api/v1/estudiantes').send(base);
    const res = await request(app).delete(`/api/v1/estudiantes/${body.id}`);
    expect(res.status).toBe(204);
  });
});