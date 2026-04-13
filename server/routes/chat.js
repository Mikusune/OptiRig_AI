import express from 'express';
import { initializeGeminiModel, generateResponse, formatMessages } from '../geminiClient.js';

const router = express.Router();

// POST /api/chat
router.post('/', async (req, res) => {
  try {
    const { messages, systemInfo } = req.body;

    // Validasi input
    if (!messages || !Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({
        error: 'Invalid request. Messages array is required.',
      });
    }

    // Initialize Gemini model
    const model = initializeGeminiModel();

    // Format messages untuk API - ensure assistant responses are labeled as 'model' not 'assistant'
    const formattedMessages = formatMessages(messages);

    // Generate response
    const aiResponse = await generateResponse(model, formattedMessages);

    // Return response
    res.json({
      success: true,
      message: aiResponse,
      systemInfo: systemInfo || null,
    });
  } catch (error) {
    console.error('Chat endpoint error:', error);
    res.status(500).json({
      error: 'Failed to process chat request',
      details: error.message,
    });
  }
});

export default router;
