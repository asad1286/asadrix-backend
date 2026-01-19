import express from 'express';
import cors from 'cors';

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (_req, res) => {
  res.json({ status: 'Asadrix backend running 🚀' });
});

export = app; // ✅ IMPORTANT
