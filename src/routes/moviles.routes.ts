import { Router } from 'express'

import {
  getMoviles,
  getMovilesResumen,
  getMovilesComparador
} from '../controllers/moviles.controller.js'

export const movilesRouter = Router()

movilesRouter.get('/', getMoviles)

movilesRouter.get(
  '/resumen',
  getMovilesResumen
)

movilesRouter.get(
  '/comparador',
  getMovilesComparador
)