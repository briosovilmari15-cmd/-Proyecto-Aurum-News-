import express from 'express';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import newsHandler from './api/news.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'AURUM NEWS Proxy',
    apiKeyConfigured: Boolean(process.env.NEWSDATA_API_KEY && process.env.NEWSDATA_API_KEY !== 'tu_clave_real_de_newsdata')
  });
});

app.get('/api/news', (req, res) => newsHandler(req, res));

app.listen(PORT, () => {
  console.log(`🚀 AURUM NEWS corriendo en http://localhost:${PORT}`);
});