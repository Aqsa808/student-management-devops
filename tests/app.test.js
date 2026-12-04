const request = require('supertest');
const app = require('../app');

beforeEach(() => app.reset());

test('adds a student', async () => {
  const res = await request(app).post('/api/students').send({ name: 'Aqsa', email: 'a@b.com' });
  expect(res.status).toBe(201);
  expect(res.body.name).toBe('Aqsa');
});

test('rejects student without email', async () => {
  const res = await request(app).post('/api/students').send({ name: 'NoEmail' });
  expect(res.status).toBe(400);
});

test('lists all students', async () => {
  await request(app).post('/api/students').send({ name: 'A', email: 'a@a.com' });
  const res = await request(app).get('/api/students');
  expect(res.body.length).toBe(1);
});

test('updates a student', async () => {
  const created = await request(app).post('/api/students').send({ name: 'Old', email: 'o@o.com' });
  const res = await request(app).put(`/api/students/${created.body.id}`).send({ name: 'New' });
  expect(res.body.name).toBe('New');
});

test('deletes a student', async () => {
  const created = await request(app).post('/api/students').send({ name: 'X', email: 'x@x.com' });
  const res = await request(app).delete(`/api/students/${created.body.id}`);
  expect(res.status).toBe(204);
});