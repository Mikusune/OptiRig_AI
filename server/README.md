# OptiRig AI - Server Setup Guide

## 📋 Prerequisites

- Node.js v16+ installed
- npm or yarn
- Google Gemini API Key ([Get it here](https://aistudio.google.com/app/apikeys))

## 🛠️ Installation

### 1. Navigate to Server Directory
```bash
cd server
```

### 2. Install Dependencies
Dependencies are already listed in `package.json`:
- express (^5.2.1)
- @google/generative-ai (^0.24.1)
- dotenv (^17.4.2)
- cors (^2.8.6)

If you need to reinstall:
```bash
npm install
```

### 3. Configure Environment Variables

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Edit `.env` and add your Gemini API Key:
```env
GEMINI_API_KEY=your_actual_api_key_here
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000
```

**How to get API Key:**
- Go to [Google AI Studio](https://aistudio.google.com/app/apikeys)
- Click "Create API Key"
- Copy the key and paste it in `.env`

## 🚀 Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Server akan berjalan di: `http://localhost:5000`

## 📡 API Endpoints

### Health Check
```bash
GET /api/health
```
Response:
```json
{
  "status": "OK",
  "message": "OptiRig AI Server is running",
  "timestamp": "2026-04-13T10:00:00.000Z"
}
```

### Chat Endpoint
```bash
POST /api/chat
```

**Request Body:**
```json
{
  "messages": [
    {
      "role": "user",
      "content": "Bagaimana cara optimize GPU saya untuk mining?"
    }
  ],
  "systemInfo": {
    "cpu": "Intel i9-13900K",
    "gpu": "RTX 4090",
    "ram": "64GB DDR5"
  }
}
```

**Response:**
```json
{
  "success": true,
  "message": "Jawaban dari OptiRig AI tentang optimasi GPU...",
  "systemInfo": {
    "cpu": "Intel i9-13900K",
    "gpu": "RTX 4090",
    "ram": "64GB DDR5"
  }
}
```

## 🔐 Security Notes

1. **Never commit `.env` to git** - Already listed in `.gitignore`
2. **API Key Protection** - Always use environment variables
3. **Use `.env.example`** - For sharing configuration template
4. **CORS Configuration** - Currently set to `localhost:3000` for development

## 📚 Project Structure

```
server/
├── index.js                 # Main server entry point
├── config.js               # Configuration & System Instruction
├── geminiClient.js         # Gemini API client & helpers
├── package.json            # Dependencies
├── .env                    # Environment variables (DO NOT COMMIT)
├── .env.example            # Environment template
└── routes/
    └── chat.js             # Chat API route handler
```

## 🧪 Testing with cURL

```bash
# Health check
curl http://localhost:5000/api/health

# Chat request
curl -X POST http://localhost:5000/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "messages": [
      {
        "role": "user",
        "content": "Apa itu CMP dan bagaimana cara memodifikasinya?"
      }
    ]
  }'
```

## 🐛 Troubleshooting

### API Key Error
- Check if `.env` file exists and properly formatted
- Verify API Key is correct in Google AI Studio
- Ensure no extra spaces in the key value

### Port Already in Use
- Change PORT in `.env` to another port (e.g., 5001)
- Or kill the process using port 5000

### CORS Error
- Ensure CLIENT_URL in `.env` matches your frontend URL
- Check CORS origin setting matches exactly

## 📝 Next Steps

1. ✅ Backend Express server setup complete
2. Next: Create Next.js/React frontend with Tailwind CSS
3. Then: Integration testing between client and server

---

**Created for OptiRig AI Project**
