# Fridge Genius — Frontend

## Deploy on Render (Static Site)

1. Create a new **Static Site** on Render
2. Connect your GitHub repo
3. Set **Root Directory**: `frontend`
4. **Build Command**: `npm install && npm run build`
5. **Publish Directory**: `dist`
6. Add environment variable:
   - `VITE_API_URL` = your backend URL (e.g. `https://fridge-genius-api.onrender.com`)

## Local Development

```bash
npm install

# Create a .env file with your backend URL
echo "VITE_API_URL=http://localhost:3001" > .env

npm run dev
```

App runs on http://localhost:5173
