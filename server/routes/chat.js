import express from 'express';
import { initializeGeminiModel, generateResponse, formatMessages } from '../geminiClient.js';
import { buildSystemInfoContext } from '../config.js';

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
    let formattedMessages = formatMessages(messages);

    // Add system info context to the last user message if available
    if (systemInfo && Object.values(systemInfo).some(val => val)) {
      const systemContext = buildSystemInfoContext(systemInfo);
      if (systemContext) {
        // Get the last message (should be user message)
        if (formattedMessages.length > 0) {
          const lastMessage = formattedMessages[formattedMessages.length - 1];
          if (lastMessage.role === 'user') {
            // Append system info to the user's message
            lastMessage.parts[0].text += systemContext;
          }
        }
      }
    }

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
