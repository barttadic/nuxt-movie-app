import { Pool } from 'pg'
import { createError } from 'h3'

let pool: Pool | null = null

export const getDbPool = () => {
  if (pool) return pool

  const config = useRuntimeConfig()
  const db = config.db

  if (!db?.host || !db?.user || !db?.password || !db?.database) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Database is not configured.'
    })
  }

  pool = new Pool({
    host: db.host,
    port: Number(db.port),
    user: db.user,
    password: db.password,
    database: db.database
  })

  return pool
}
