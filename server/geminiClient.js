import { GoogleGenerativeAI } from '@google/generative-ai';
import { config, SYSTEM_INSTRUCTION } from './config.js';

const genAI = new GoogleGenerativeAI(config.apiKey);

export const initializeGeminiModel = () => {
  return genAI.getGenerativeModel({
    model: 'gemini-3-flash-preview',
    systemInstruction: SYSTEM_INSTRUCTION,
  });
};

export const generateResponse = async (model, messages) => {
  try {
    // Start a new chat session with the model
    const chat = model.startChat({
      history: messages.slice(0, -1), // All messages except the last one are history
    });

    // Send only the last message (user's current message)
    const lastMessage = messages[messages.length - 1];
    const response = await chat.sendMessage(lastMessage.parts);
    const textContent = response.response.text();
    return textContent;
  } catch (error) {
    console.error('Error generating response from Gemini:', error);
    throw new Error('Failed to generate response from AI model');
  }
};

// Format pesan untuk diubah menjadi content format yang sesuai dengan Gemini API
export const formatMessages = (messages) => {
  return messages.map((msg) => ({
    role: msg.role === 'user' ? 'user' : 'model',
    parts: [{ text: msg.content }],
  }));
};
