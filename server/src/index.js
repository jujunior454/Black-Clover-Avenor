import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import express from 'express'
import session from 'express-session'
import env, { isProd } from './config.js'
import { initDb, closeDb } from './db.js'
import authRoutes from './routes/auth.js'
import candidatureRoutes from './routes/candidatures.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST_DIR = path.resolve(__dirname, '../../dist')

await initDb()

const app = express()
app.set('trust proxy', 1)
app.disable('x-powered-by')

app.use(
  session({
    name: 'bcavenor.sid',
    secret: env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: isProd,
      maxAge: 1000 * 60 * 60 * 24 * 7,
    },
  }),
)

app.use('/api/auth', authRoutes)
app.use('/api/candidatures', candidatureRoutes)

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', env: env.NODE_ENV, db: env.DB_DRIVER })
})

// En production, le backend sert le build du frontend (SPA + fallback)
if (fs.existsSync(DIST_DIR)) {
  app.use(express.static(DIST_DIR))
  app.get(/^(?!\/api\/).*/, (_req, res) => {
    res.sendFile(path.join(DIST_DIR, 'index.html'))
  })
} else if (isProd) {
  console.warn('[warn] dist/ introuvable : lancez `npm run build` à la racine pour servir le frontend.')
}

// Réponses JSON d'erreur propres (incluant les erreurs de la session/DB)
app.use((err, _req, res, _next) => {
  console.error('[server]', err)
  res.status(500).json({ error: 'Erreur interne du serveur.' })
})

const server = app.listen(env.PORT, () => {
  console.log(`[server] BLACK CLOVER AVENOR — API prête sur :${env.PORT} (${env.NODE_ENV})`)
  console.log(`[server] Origine publique : ${env.PUBLIC_ORIGIN} | Frontend dev : ${env.FRONTEND_ORIGIN}`)
  console.log(`[server] Admins (SteamID) : ${env.ADMIN_STEAMIDS.length > 0 ? env.ADMIN_STEAMIDS.join(', ') : 'aucun'}`)
})

async function shutdown(signal) {
  console.log(`\n[server] ${signal} reçu, arrêt propre…`)
  server.close()
  await closeDb()
  process.exit(0)
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))
