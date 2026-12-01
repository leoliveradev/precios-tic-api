import express from 'express'
import cors from 'cors'
import 'dotenv/config'

import { movilesRouter } from './routes/moviles.routes.js'

import {
  errorHandler,
  notFound
} from './middlewares/errorHandler.js'

const app = express()

const PORT =
  process.env.PORT || 3000

app.use(cors())
app.use(express.json())

app.get('/', (_req, res) => {
  res.json({
    name: 'Precios API',
    version: '1.0.0'
  })
})

app.get('/health', (_req, res) => {
  res.json({
    status: 'ok'
  })
})

app.use(
  '/api/v1/precios/moviles',
  movilesRouter
)

app.use(notFound)
app.use(errorHandler)

app.listen(PORT, () => {
  console.log(
    `🚀 Server running on port ${PORT}`
  )
})