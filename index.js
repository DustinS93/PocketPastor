#!/usr/bin/env node

/**
 * Pocket Pastor - Main Entry Point
 * A spiritual guidance and support application
 */

// Load environment variables
require('dotenv').config();

const express = require('express');
const path = require('path');
const { provideGuidance } = require('./src/guidanceService');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// API Routes
app.post('/api/guidance', async (req, res) => {
  try {
    const { situation } = req.body;

    if (!situation || situation.trim().length === 0) {
      return res.status(400).json({ error: 'Please share what you are going through.' });
    }

    // Get spiritual guidance (using AI when available)
    const guidance = await provideGuidance(situation);

    res.json(guidance);
  } catch (error) {
    console.error('Error providing guidance:', error);
    res.status(500).json({ error: 'An error occurred while seeking guidance.' });
  }
});

// Serve index.html for root route
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
function startServer() {
  app.listen(PORT, () => {
    const aiEnabled = !!process.env.OPENROUTER_API_KEY;

    console.log('=================================');
    console.log('   Pocket Pastor is running!');
    console.log('=================================');
    console.log(`\nMode: ${aiEnabled ? 'AI-Powered (OpenRouter Polaris)' : 'Keyword Matching'}`);
    if (!aiEnabled) {
      console.log('💡 Tip: Set OPENROUTER_API_KEY for AI-powered responses');
    }
    console.log(`\nOpen your browser and visit:`);
    console.log(`\n   http://localhost:${PORT}\n`);
    console.log('Share what\'s on your heart and receive Biblical guidance.');
    console.log('=================================\n');
  });
}

// Run the application
if (require.main === module) {
  startServer();
}

module.exports = { app, startServer };
