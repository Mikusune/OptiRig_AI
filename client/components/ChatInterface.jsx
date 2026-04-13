'use client';

import React, { useState, useRef, useEffect } from 'react';
import { MessageBubble } from './MessageBubble';
import { InputBar } from './InputBar';
import { AlertCircle, Trash2 } from 'lucide-react';

export function ChatInterface({ systemInfo }) {
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (content) => {
    // Add user message
    const userMessage = {
      role: 'user',
      content,
    };

    setMessages((prev) => [...prev, userMessage]);
    setError(null);
    setIsLoading(true);

    try {
      // Send to backend API
      const response = await fetch('http://localhost:5000/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          systemInfo,
        }),
      });

      if (!response.ok) {
        throw new Error(`API error: ${response.statusText}`);
      }

      const data = await response.json();

      // Add AI response
      if (data.success && data.message) {
        const aiMessage = {
          role: 'assistant',
          content: data.message,
        };
        setMessages((prev) => [...prev, aiMessage]);
      } else {
        throw new Error(data.error || 'Failed to get response');
      }
    } catch (err) {
      console.error('Chat error:', err);
      setError(
        err.message ||
          'Gagal mengirim pesan. Pastikan server berjalan di localhost:5000'
      );
      // Remove the user message if there's an error
      setMessages((prev) => prev.slice(0, -1));
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    if (confirm('Hapus semua pesan? Tindakan ini tidak dapat dibatalkan.')) {
      setMessages([]);
      setError(null);
    }
  };

  return (
    <div className="h-full flex flex-col bg-gradient-dark">
      {/* Header */}
      <div className="border-b border-slate-700 bg-slate-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-white">OptiRig AI</h1>
            <p className="text-sm text-slate-400">
              PC Troubleshooting & Modding Guide Specialist
            </p>
          </div>
          {messages.length > 0 && (
            <button
              onClick={clearMessages}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 rounded transition"
              title="Hapus semua pesan"
            >
              <Trash2 size={16} />
              <span className="hidden sm:inline">Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="mb-4 text-5xl">💻</div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Selamat datang di OptiRig AI
            </h2>
            <p className="text-slate-400 max-w-sm">
              Saya adalah ahli dalam optimasi PC, hardware modding, dan
              troubleshooting. Tanyakan apa saja tentang PC Anda!
            </p>
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="bg-slate-800 border border-slate-700 p-3 rounded text-left">
                <p className="text-sm font-semibold text-blue-400">
                  GPU Mining Mods
                </p>
                <p className="text-xs text-slate-400">
                  CMP 30HX, undervolting, power limiting
                </p>
              </div>
              <div className="bg-slate-800 border border-slate-700 p-3 rounded text-left">
                <p className="text-sm font-semibold text-blue-400">
                  Troubleshooting
                </p>
                <p className="text-xs text-slate-400">
                  Diagnostik hardware dan thermal management
                </p>
              </div>
            </div>
          </div>
        ) : (
          <>
            {messages.map((msg, idx) => (
              <MessageBubble key={idx} role={msg.role} content={msg.content} />
            ))}
            {isLoading && (
              <MessageBubble role="assistant" content="" isLoading={true} />
            )}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Error Alert */}
      {error && (
        <div className="mx-6 mb-4 flex items-center gap-3 bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded">
          <AlertCircle size={20} className="flex-shrink-0" />
          <p className="text-sm">{error}</p>
          <button
            onClick={() => setError(null)}
            className="ml-auto text-red-300 hover:text-red-100"
          >
            ✕
          </button>
        </div>
      )}

      {/* Input */}
      <InputBar onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  );
}
