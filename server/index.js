import express from 'express'
import cors from 'cors'
import path from 'path'
import { fileURLToPath } from 'url'
import { initDB } from './db.js'
import authRoutes from './routes/auth.js'
import accountRoutes from './routes/account.js'
import zipRoutes from './routes/zip.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const app = express()
const PORT = process.env.PORT || 3000

// Middleware
app.use(cors())
app.use(express.json())

// Initialize database
initDB()

// API routes
app.use('/api/auth', authRoutes)
app.use('/api/account', accountRoutes)
app.use('/api/zip-check', zipRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// Serve frontend in production (when Vite builds into ../dist)
const distPath = path.resolve(__dirname, '..', 'dist')
app.use(express.static(distPath))
app.get('*', (req, res) => {
  if (!req.path.startsWith('/api')) {
    res.sendFile(path.join(distPath, 'index.html'))
  }
})

app.listen(PORT, '0.0.0.0', () => {
  console.log(`PureFlow API server running on port ${PORT}`)
  console.log(`Serving frontend from: ${distPath}`)
})