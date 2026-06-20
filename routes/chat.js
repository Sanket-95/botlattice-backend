const express = require('express');
const router = express.Router();
const mockReplies = require('../data/mockReplies.json');

// Tracks conversation turn index per session (in-memory, resets on server restart)
const sessions = {};

router.post('/:id/chat', (req, res) => {
  const { id } = req.params;
  const { sessionId, userMessage } = req.body;

  const replies = mockReplies[id];
  if (!replies) return res.status(404).json({ error: 'No mock replies for this bot' });

  if (!sessions[sessionId]) sessions[sessionId] = 0;

  const turn = sessions[sessionId];
  const allBotMessages = replies.filter(r => r.sender === 'bot');
  const botReply = allBotMessages[turn] || allBotMessages[allBotMessages.length - 1];

  sessions[sessionId] = Math.min(turn + 1, allBotMessages.length - 1);

  res.json({
    sender: 'bot',
    text: botReply.text,
    timestamp: new Date().toISOString()
  });
});

// Reset session
router.delete('/:id/chat/:sessionId', (req, res) => {
  delete sessions[req.params.sessionId];
  res.json({ reset: true });
});

module.exports = router;
