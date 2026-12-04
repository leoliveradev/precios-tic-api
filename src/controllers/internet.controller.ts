import type {
  Request,
  Response,
  NextFunction
} from 'express'

import { supabase } from '../config/supabase.js'

export async function getInternet(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { data, error } = await supabase
      .from('precios_vw_internet_ultimo_periodo')
      .select('*')

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

export async function getInternetResumen(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { data, error } = await supabase
      .from('precios_vw_internet_resumen')
      .select('*')

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}

export async function getInternetComparador(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { data, error } = await supabase
      .from('precios_vw_internet_comparador')
      .select('*')

    if (error) throw error

    res.json(data)
  } catch (error) {
    next(error)
  }
}