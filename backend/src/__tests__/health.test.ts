import request from 'supertest';
import { createApp } from '../app.js';

describe('GET /health', () => {
  it('retorna 200 com status ok', async () => {
    const app = createApp();
    const response = await request(app).get('/health');
    expect(response.status).toBe(200);
    expect(response.body).toEqual({ status: 'ok' });
  });
});
