import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import { Scalar } from '@scalar/express-api-reference'

import { movilesRouter } from './routes/moviles.routes.js'
import { internetRouter } from './routes/internet.routes.js'

import {
  errorHandler,
  notFound
} from './middlewares/errorHandler.js'
import { fileURLToPath } from 'url'
import path from 'path'

const app = express()

const __dirname = path.dirname(
  fileURLToPath(import.meta.url)
)

app.get('/openapi.yaml', (_req, res) => {
  res.sendFile(
    path.resolve(
      __dirname,
      '../docs/openapi.yaml'
    )
  )
})

app.use(cors())
app.use(express.json())

app.use(
  '/api-docs',
  Scalar({
    url: '/openapi.yaml',
    theme: 'purple',
  })
)

app.get('/', (_req, res) => {
  res.json({
    name: 'Precios TIC API',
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

app.use(
  '/api/v1/precios/internet',
  internetRouter
)

app.use(notFound)
app.use(errorHandler)

export default app