import express from 'express';

export function createApp() {
  const app = express();

  app.use(express.json());

  // rota de verificação de saúde da aplicação
  app.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  return app;
}
