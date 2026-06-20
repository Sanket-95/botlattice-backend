const express = require('express');
const router = express.Router();
const bots = require('../data/bots.json');

router.get('/', (req, res) => {
  res.json(bots);
});

router.get('/:id', (req, res) => {
  const bot = bots.find(b => b.id === req.params.id);
  if (!bot) return res.status(404).json({ error: 'Bot not found' });
  res.json(bot);
});

module.exports = router;
