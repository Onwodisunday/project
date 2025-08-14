const request = require('supertest');
const app = require('../src/app');

describe('Web App', () => {
  it('serves the homepage (index.html)', async () => {
    const res = await request(app).get('/');
    expect(res.statusCode).toBe(200);
    expect(res.text).toContain('Hello from Jenkins Web App');
  });

  it('returns health JSON', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('status', 'ok');
    expect(res.body).toHaveProperty('message');
  });
});
