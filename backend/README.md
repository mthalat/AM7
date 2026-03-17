# Fridge Genius — Backend

## Deploy on Render (Web Service)

1. Create a new **Web Service** on Render
2. Connect your GitHub repo
3. Set **Root Directory**: `backend`
4. **Build Command**: `npm install && npm run build`
5. **Start Command**: `npm start`
6. Add environment variable:
   - `GOOGLE_API_KEY` = your Google Gemini API key

## Local Development

```bash
npm install
npm run dev
```

Server runs on port 3001 by default.
