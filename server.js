require('dotenv').config();
const express = require('express');
const cors = require('cors');

const botsRouter = require('./routes/bots');
const chatRouter = require('./routes/chat');

const app = express();
const PORT = process.env.PORT || 5000;
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'http://localhost:5173';

app.use(cors({
  origin: [ALLOWED_ORIGIN, 'http://localhost:5173'],
  methods: ['GET', 'POST', 'DELETE'],
  allowedHeaders: ['Content-Type']
}));

app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/api/bots', botsRouter);
app.use('/api/bots', chatRouter);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`CORS allowed for: ${ALLOWED_ORIGIN}`);
});
