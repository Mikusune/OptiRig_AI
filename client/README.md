# OptiRig AI - Frontend Setup & Development Guide

## 📋 Prerequisites

- Node.js v18+ installed
- npm or yarn
- Backend server running on `http://localhost:5000`

## 🛠️ Installation

### 1. Navigate to Client Directory
```bash
cd client
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables

Environment is already configured in `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

If you need to change the API URL, edit `.env.local` accordingly.

## 🚀 Running the Frontend

### Development Mode (with hot reload)
```bash
npm run dev
```

Frontend akan berjalan di: `http://localhost:3000`

### Production Build
```bash
npm run build
npm start
```

## 🎨 UI Features

### Dark Theme
- **Primary Colors**: Slate-900 background with Slate-800 accents
- **Accent Color**: Electric Blue (#3B82F6)
- **Modern Design**: Clean, minimal UI with smooth animations

### Components

#### 1. **ChatInterface** (`components/ChatInterface.jsx`)
- Main chat display area
- Message history management
- Auto-scroll to latest messages
- Error handling & display
- Clear messages button
- Welcome screen with suggestions

#### 2. **MessageBubble** (`components/MessageBubble.jsx`)
- User and AI message rendering
- Markdown support for AI responses
- Loading animation
- Custom styling for different roles

#### 3. **InputBar** (`components/InputBar.jsx`)
- Text input field
- Send button with loading state
- Keyboard shortcuts (Enter to send, Shift+Enter for new line)
- Disabled state during loading

#### 4. **Sidebar** (`components/Sidebar.jsx`)
- System information display
- Expandable/collapsible
- Fields: CPU, GPU, RAM, Motherboard, Power Supply
- Real-time sync with main component

## 📊 Project Structure

```
client/
├── app/                           # Next.js app directory
│   ├── page.tsx                  # Main page
│   ├── layout.tsx                # Root layout
│   ├── globals.css               # Global styles
│   └── not-found.tsx             # 404 page
│
├── components/                    # React components
│   ├── ChatInterface.jsx          # Main chat component
│   ├── MessageBubble.jsx          # Message display
│   ├── InputBar.jsx               # Input field
│   └── Sidebar.jsx                # System info sidebar
│
├── lib/                           # Utility functions
│   └── api.js                     # API client & helpers
│
├── public/                        # Static assets
│
├── package.json                   # Dependencies
├── next.config.js                 # Next.js config
├── tailwind.config.js             # Tailwind config
├── tsconfig.json                  # TypeScript config
├── .env.local                     # Environment variables
├── .env.example                   # Environment template
└── README.md                      # This file
```

## 🔗 API Integration

The frontend communicates with the backend at `http://localhost:5000/api/chat`.

### Request Format
```javascript
{
  "messages": [
    {
      "role": "user",
      "content": "Pertanyaan dari user..."
    }
  ],
  "systemInfo": {
    "cpu": "Intel i9",
    "gpu": "RTX 4090",
    "ram": "64GB",
    "motherboard": "MSI Z790",
    "powerSupply": "1200W"
  }
}
```

### Response Format
```javascript
{
  "success": true,
  "message": "Jawaban dari OptiRig AI...",
  "systemInfo": { ... }
}
```

## 🎯 Key Features Implemented

✅ **Responsive Design** - Works on desktop and mobile
✅ **Dark Mode** - Slate/Zinc with Electric Blue accents
✅ **Markdown Rendering** - AI responses formatted beautifully
✅ **Chat History** - Full conversation memory
✅ **System Info Sidebar** - Track your PC specs
✅ **Loading States** - Visual feedback during API calls
✅ **Error Handling** - User-friendly error messages
✅ **Auto-scroll** - Messages scroll to bottom automatically
✅ **Keyboard Shortcuts** - Enter to send, Shift+Enter for multiline

## 🎨 Tailwind CSS Customization

Custom colors and animations defined in `tailwind.config.js`:
- Electric Blue accent: `#3B82F6`
- Slate-900 background
- Custom animations (pulse, shimmer)
- Responsive utilities

## 🌐 CORS Configuration

Both frontend and backend are configured for cross-origin requests:
- Frontend running on: `http://localhost:3000`
- Backend running on: `http://localhost:5000`
- CORS enabled in Express server

## 🧪 Testing the Frontend

1. **Start backend** (in another terminal):
   ```bash
   cd server
   npm run dev
   ```

2. **Start frontend**:
   ```bash
   cd client
   npm run dev
   ```

3. **Open browser**: `http://localhost:3000`

4. **Test chat**:
   - Enter your system info in the sidebar
   - Type a question
   - Send and see AI response

## 🐛 Troubleshooting

### API Connection Error
- Ensure backend is running on `http://localhost:5000`
- Check `NEXT_PUBLIC_API_URL` in `.env.local`
- Browser console should show connection attempts

### Port Already in Use
- Change port with: `npm run dev -- -p 3001`
- Or kill the process using port 3000

### Build Errors
- Delete `.next` folder: `rm -r .next`
- Reinstall dependencies: `npm install`
- Rebuild: `npm run build`

## 📦 Dependencies

### Core
- **next** - React framework
- **react** & **react-dom** - UI library
- **axios** - HTTP client

### Styling
- **tailwindcss** - Utility styles
- **postcss** & **autoprefixer** - CSS processing

### UI/UX
- **react-markdown** - Render markdown responses
- **lucide-react** - Beautiful icons
- **clsx** - Conditional className builder

## 🔐 Security Notes

- API URL is public (NEXT_PUBLIC prefix) - it's safe to expose to frontend
- Sensitive data (API keys) stays on backend
- CORS configured to accept requests only from specific origins
- No authentication currently (add JWT if needed later)

## 📝 Next Steps / Future Enhancements

- [ ] Add message export functionality (JSON/PDF)
- [ ] Implement message search
- [ ] Add conversation saving to localStorage
- [ ] Create settings panel for theme customization
- [ ] Add mobile sidebar drawer
- [ ] Implement user authentication
- [ ] Add typing indicators
- [ ] Create conversation history
- [ ] Add voice input support

## 🚀 Deployment

### Vercel (Recommended for Next.js)
```bash
npm i -g vercel
vercel
```

### Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

**Created for OptiRig AI Project** 🎮💻
