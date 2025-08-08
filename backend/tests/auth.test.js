const request = require('supertest');
const app = require('../app'); // note: app starts DB connection; tests for demo only

describe('Auth endpoints - smoke', () => {
  test('GET / should respond', async () => {
    const res = await request('http://localhost:3000').get('/');
    expect(res.statusCode).toBe(200);
  }, 10000);
});
