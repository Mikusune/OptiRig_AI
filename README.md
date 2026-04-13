# OptiRig AI - PC Troubleshooting & Modding Guide Chatbot

> A specialized AI chatbot powered by Google Gemini for PC optimization, hardware modding, and troubleshooting.

## 📋 Project Overview

OptiRig AI adalah chatbot spesialis yang membantu pengguna dalam:
- **Optimasi PC** - Performance tuning dan driver configuration
- **Hardware Modding** - GPU mining modifications, CMP 30HX customization
- **Troubleshooting** - System diagnostics dan problem solving
- **Electrical Grounding** - PC power supply dan electrical safety

## 🏗️ Project Structure

```
OptiRig_AI/
├── server/                          # Node.js + Express Backend
│   ├── index.js                    # Main server entry point
│   ├── config.js                   # Configuration & System Instruction
│   ├── geminiClient.js             # Gemini API integration
│   ├── package.json                # Dependencies
│   ├── .env                        # Environment variables (KEEP SECRET)
│   ├── .env.example                # Environment template
│   ├── README.md                   # Server setup guide
│   └── routes/
│       └── chat.js                 # Chat API route
│
├── client/                          # Next.js/React Frontend
│   ├── app/                        # Next.js app directory
│   │   ├── page.tsx               # Main chat page
│   │   ├── layout.tsx             # Root layout
│   │   ├── globals.css            # Global styles
│   │   └── not-found.tsx          # 404 page
│   ├── components/                 # React components
│   │   ├── ChatInterface.jsx      # Main chat component
│   │   ├── MessageBubble.jsx      # Message display
│   │   ├── InputBar.jsx           # Input field
│   │   └── Sidebar.jsx            # System info sidebar
│   ├── lib/
│   │   └── api.js                 # API client utilities
│   ├── public/                     # Static assets
│   ├── package.json                # Dependencies
│   ├── tailwind.config.js          # Tailwind configuration
│   ├── tsconfig.json              # TypeScript config
│   ├── .env.local                 # Environment variables
│   ├── .env.example               # Environment template
│   └── README.md                  # Frontend guide
│
├── .gitignore                       # Git ignore rules
└── README.md                        # This file
```

## ⚡ Tech Stack

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js v5.2.1
- **AI Model**: Google Gemini (gemini-3-flash-preview)
- **Config Management**: dotenv
- **CORS**: Enabled for client-server communication

### Frontend
- **Framework**: Next.js 14
- **UI Library**: React 18
- **Styling**: Tailwind CSS 3
- **Markdown**: react-markdown
- **Icons**: lucide-react
- **HTTP Client**: axios
- **Theme**: Dark Mode (Slate/Zinc) with Electric Blue accents

## 🚀 Quick Start Guide

### Prerequisites
- Node.js v16+ (backend) and v18+ (frontend)
- Google Gemini API Key: [Get it here](https://aistudio.google.com/app/apikeys)

### 1️⃣ Backend Setup (Terminal 1)

```bash
# Navigate to server
cd server

# Install dependencies (if needed)
npm install

# Configure API key
# Edit .env and add your GEMINI_API_KEY
cp .env.example .env
# Then open .env and paste your API key

# Start development server
npm run dev
```

Expected output:
```
🚀 OptiRig AI Server running on http://localhost:5000
📝 Environment: development
🔌 API Key loaded: ✓
🌐 CORS enabled for: http://localhost:3000
```

### 2️⃣ Frontend Setup (Terminal 2)

```bash
# Navigate to client
cd client

# Install dependencies
npm install

# Start development server
npm run dev
```

Expected output:
```
> ready - started server on 0.0.0.0:3000, url: http://localhost:3000
```

### 3️⃣ Open in Browser

Visit: **`http://localhost:3000`**

## ✨ UI Features

### Theme & Design
- **Background**: Dark Slate (900) with gradient
- **Accent Color**: Electric Blue (#3B82F6)
- **Typography**: Clean, readable fonts
- **Animations**: Smooth transitions and loading states

### Components

#### ChatInterface
- Message history display
- Real-time chat interface
- Loading animations
- Error messages with dismiss
- Clear conversation button
- Welcome screen

#### Sidebar
- System Information fields
- CPU, GPU, RAM, Motherboard, PSU
- Collapsible design
- Real-time sync with chat
- Hidden on mobile (shown on lg screens)

#### Message Bubbles
- User messages: Blue background, right-aligned
- AI messages: Dark gray, left-aligned with icon
- **Markdown support** for formatted responses
- Loading animation with bouncing dots

#### Input Bar
- Text input field
- Send button with loading state
- Keyboard shortcuts:
  - **Enter**: Send message
  - **Shift+Enter**: New line

## 📡 API Documentation

### POST /api/chat
Send messages and receive AI responses.

**Request:**
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "Bagaimana cara overclock GPU RTX 4090 dengan aman?"
      }
    ],
    "systemInfo": {
      "cpu": "Intel i9-13900K",
      "gpu": "RTX 4090",
      "ram": "64GB DDR5"
    }
  }'
```

**Response:**
```json
{
  "success": true,
  "message": "Jawaban detail dari OptiRig AI dengan format markdown...",
  "systemInfo": { "cpu": "Intel i9-13900K", ... }
}
```

### GET /api/health
Server health check.

```bash
curl http://localhost:5000/api/health
```

Response:
```json
{
  "status": "OK",
  "message": "OptiRig AI Server is running",
  "timestamp": "2026-04-13T10:00:00.000Z"
}
```

## ✅ Implemented Features

- ✅ Express backend with Gemini API integration
- ✅ Chat history & conversation memory
- ✅ System instruction for specialized behavior
- ✅ Environment variable security (.env)
- ✅ Modern dark-themed Next.js frontend
- ✅ System information sidebar
- ✅ **Markdown response rendering**
- ✅ Loading states & animations
- ✅ Error handling & user feedback
- ✅ Responsive design
- ✅ CORS enabled for cross-origin requests
- ✅ TypeScript support
- ✅ Auto-scroll to latest messages
- ✅ Keyboard shortcuts

## 🔐 Security

- ✅ API Keys in `.env` (never committed)
- ✅ `.gitignore` configured properly
- ✅ CORS restricted to specific origins
- ✅ No sensitive data in frontend
- ✅ Environment-based configuration
- ✅ Error messages don't leak internals

## 📚 Detailed Documentation

- **[Server Setup Guide](./server/README.md)** - Backend configuration, API endpoints, troubleshooting
- **[Frontend Setup Guide](./client/README.md)** - Frontend development, components, styling, deployment

## 🧪 Testing the Application

### Test Chat Functionality

1. Ensure both servers are running
2. Open `http://localhost:3000`
3. Try sending a message like:
   ```
   "Halo OptiRig! Gimana cara pasang grounding yang aman di PC?"
   ```
4. You should get a detailed response from the AI

### Try These Questions

- "Apa bedanya CMP 30HX dengan RTX 4090?"
- "Bagaimana cara undervolting GPU yang benar?"
- "Gimana cara grounding PC yang tepat?"
- "Apa saja driver yang perlu di-spoof untuk mining?"

## 🛠️ Development Commands

### Backend
```bash
cd server

# Development (auto-reload)
npm run dev

# Production
npm start

# Check health
curl http://localhost:5000/api/health
```

### Frontend
```bash
cd client

# Development (auto-reload)
npm run dev

# Production build
npm run build

# Run production
npm start

# Lint code
npm run lint
```

## 🐛 Troubleshooting

### Backend Issues

**Error: "API Key loaded: ✗"**
- Edit `server/.env` and add your GEMINI_API_KEY
- Get key from: https://aistudio.google.com/app/apikeys

**Port 5000 already in use**
- Edit `server/.env` and change PORT to 5001
- Update `NEXT_PUBLIC_API_URL` in `client/.env.local`

### Frontend Issues

**"Cannot connect to server"**
- Verify backend is running on http://localhost:5000
- Check `NEXT_PUBLIC_API_URL` in `client/.env.local`
- Check browser console for error details

**Port 3000 already in use**
- Run: `npm run dev -- -p 3001`

## 📦 Dependencies Summary

### Backend (server/package.json)
- express (5.2.1) - Web framework
- @google/generative-ai - Gemini API client
- dotenv - Environment variables
- cors - Cross-origin support

### Frontend (client/package.json)
- next (14.1.0) - React framework
- react (18.3.1) - UI library
- tailwindcss (3.4.1) - Styling
- react-markdown (9.0.1) - Markdown rendering
- lucide-react (0.344.0) - Icons
- axios (1.6.5) - HTTP client

## 🚀 Deployment Options

### Vercel (Recommended for Next.js)
```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
cd client
vercel
```

### Docker

Create `Dockerfile` in root:
```dockerfile
FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY package*.json ./
RUN npm install --production
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t optirig-ai .
docker run -p 3000:3000 optirig-ai
```

## 📝 Project Timeline

- ✅ **Phase 1**: Backend Express server + Gemini integration
- ✅ **Phase 2**: Frontend Next.js + React components + Tailwind CSS
- 🔄 **Phase 3**: Integration testing & bug fixes
- ⏳ **Phase 4**: Deployment & optimization

## 🎯 Future Enhancements

- [ ] Message export (JSON/PDF)
- [ ] Conversation history & search
- [ ] localStorage for offline messages
- [ ] User authentication & profiles
- [ ] Voice input/output
- [ ] Dark/Light theme toggle
- [ ] Mobile app (React Native)
- [ ] Real-time typing indicators
- [ ] Code syntax highlighting
- [ ] Image upload support

## 📧 Support & Issues

For questions or issues:
1. Check individual README files (server/ and client/)
2. Review browser console for errors
3. Verify backend is running: `curl http://localhost:5000/api/health`
4. Check environment variables are set correctly

## 📄 License

ISC

---

**OptiRig AI Project** - Created with ❤️ for PC enthusiasts and professionals
Last Updated: April 2026
