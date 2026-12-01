const request = require('supertest');
const app = require('./app');

describe('GET /', () => {
    it('should return KT3 App', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Wrong Text');
    });
});

describe('GET /health', () => {
    it('should return status ok', async () => {
        const response = await request(app).get('/health');
        expect(response.status).toBe(200);
        expect(response.body).toEqual({ status: 'ok' });
    });
});