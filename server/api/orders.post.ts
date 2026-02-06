import { createError } from 'h3'
import { getDbPool } from '../utils/db'

export default defineEventHandler(async () => {
  try {
    const pool = getDbPool()
    const result = await pool.query(
      'INSERT INTO orders DEFAULT VALUES RETURNING id, created_at'
    )
    return result.rows[0]
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to create order.'
    })
  }
})
