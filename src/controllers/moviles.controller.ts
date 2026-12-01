import type {
  Request,
  Response,
  NextFunction
} from 'express'

import { supabase } from '../config/supabase.js'

export async function getMoviles(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { data, error } = await supabase
      .from('precios_vw_moviles_actual')
      .select('*')

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

export async function getMovilesResumen(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { data, error } = await supabase
      .from('precios_vw_moviles_resumen')
      .select('*')

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

export async function getMovilesComparador(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { data, error } = await supabase
      .from('precios_vw_moviles_comparador')
      .select('*')

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}