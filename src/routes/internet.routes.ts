import { Router } from 'express'

import {
  getInternet,
  getInternetResumen,
  getInternetComparador
} from '../controllers/internet.controller.js'

export const internetRouter = Router()

internetRouter.get('/', getInternet)

internetRouter.get(
  '/resumen',
  getInternetResumen
)

internetRouter.get(
  '/comparador',
  getInternetComparador
)