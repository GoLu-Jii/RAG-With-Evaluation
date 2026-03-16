# RAG Frontend

A minimal, modern React + Vite frontend for the RAG Evaluation System with a black and white theme.

## Features

- **Document Upload**: Drag-and-drop or file picker for PDF document uploads
- **Query Interface**: Clean query interface with real-time answer generation
- **Source Citations**: Display of document sources with metadata
- **Evaluation Metrics**: Latency and retrieved chunks display for evaluation purposes
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the frontend directory:
```bash
# Backend API URL
# For local development, use: http://localhost:7860
# For HuggingFace Spaces deployment, use your Spaces URL
VITE_API_URL=http://localhost:7860
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Environment Variables

- `VITE_API_URL`: The URL of the backend API (defaults to `http://localhost:7860`)

## Project Structure

```
frontend/
├── src/
│   ├── components/       # React components
│   │   ├── DocumentUpload.tsx
│   │   ├── QueryInterface.tsx
│   │   ├── SourceList.tsx
│   │   ├── MetricsDisplay.tsx
│   │   └── Layout.tsx
│   ├── services/         # API service layer
│   │   └── api.ts
│   ├── styles/           # Theme styles
│   │   └── theme.css
│   ├── App.tsx
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## Development

The frontend uses:
- **React 19** with TypeScript
- **Vite** for fast development and building
- **Axios** for API requests
- **React Icons** for minimal iconography

## Deployment

The frontend can be deployed as static files to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Make sure to set the `VITE_API_URL` environment variable in your deployment platform to point to your HuggingFace Spaces backend URL.
