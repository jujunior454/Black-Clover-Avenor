import 'dotenv/config'

function required(name, fallback) {
  const value = process.env[name] ?? fallback
  if (value === undefined || value === '') {
    throw new Error(`Variable d'environnement manquante : ${name}`)
  }
  return value
}

const env = {
  NODE_ENV: process.env.NODE_ENV ?? 'development',
  PORT: Number(process.env.PORT ?? 3000),
  PUBLIC_ORIGIN: required('PUBLIC_ORIGIN', 'http://localhost:5173'),
  SESSION_SECRET: required('SESSION_SECRET', ''),
  DB_DRIVER: process.env.DB_DRIVER ?? 'sqlite',
  MYSQL: {
    host: process.env.DB_HOST ?? '127.0.0.1',
    port: Number(process.env.DB_PORT ?? 3306),
    user: process.env.DB_USER ?? '',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? '',
  },
  SQLITE_PATH: process.env.SQLITE_PATH ?? './data/dev.sqlite',
  STEAM_API_KEY: process.env.STEAM_API_KEY ?? '',
  ADMIN_STEAMIDS: (process.env.ADMIN_STEAMIDS ?? '')
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean),
  FRONTEND_ORIGIN: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173',
}

if (!env.SESSION_SECRET) {
  throw new Error(
    'SESSION_SECRET manquante : générez-en une avec `node -e "console.log(require(\'crypto\').randomBytes(48).toString(\'hex\'))"`',
  )
}

if (env.DB_DRIVER === 'mysql' && (!env.MYSQL.user || !env.MYSQL.database)) {
  throw new Error('DB_DRIVER=mysql : DB_USER et DB_NAME sont obligatoires')
}

export const isProd = env.NODE_ENV === 'production'
export default env
