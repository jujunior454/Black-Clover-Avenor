import { Router } from 'express'
import env, { isProd } from '../config.js'
import { buildLoginUrl, verifyCallback, fetchSteamProfile } from '../steam.js'
import { upsertUser, syncAdminRole, getUser } from '../db.js'

const router = Router()

const STEAM_LOGIN_ENDPOINT = 'https://steamcommunity.com/openid/login'

function sanitizeNextPath(value) {
  if (typeof value !== 'string') return null
  if (!value.startsWith('/') || value.startsWith('//') || value.includes('://')) return null
  return value
}

router.get('/steam', (req, res) => {
  const origin = isProd ? env.PUBLIC_ORIGIN : req.protocol === 'https' ? env.FRONTEND_ORIGIN : `http://${req.headers.host ?? 'localhost:5173'}`
  const next = sanitizeNextPath(req.query.from) ?? '/profil'
  const returnTo = `${origin}/api/auth/steam/return?next=${encodeURIComponent(next)}`
  const realm = new URL(returnTo).origin
  res.redirect(buildLoginUrl(returnTo, realm))
})

router.get('/steam/return', async (req, res) => {
  const query = {}
  for (const [key, value] of Object.entries(req.query)) {
    if (key.startsWith('openid.')) query[key] = String(value)
  }

  const origin = isProd ? env.PUBLIC_ORIGIN : `http://${req.headers.host ?? 'localhost:5173'}`
  const next = sanitizeNextPath(req.query.next) ?? '/profil'
  const expectedReturnTo = `${origin}/api/auth/steam/return?next=${encodeURIComponent(next)}`

  try {
    const steamId = await verifyCallback(query, expectedReturnTo)
    if (!steamId) {
      return res.redirect(`${env.FRONTEND_ORIGIN}/connexion?erreur=verification`)
    }

    const profile = await fetchSteamProfile(steamId, env.STEAM_API_KEY)
    let user = await upsertUser(steamId, profile)
    if (!user) user = await getUser(steamId)
    user = await syncAdminRole(user)

    req.session.regenerate((err) => {
      if (err) {
        console.error('[auth] session regenerate:', err)
        return res.redirect(`${env.FRONTEND_ORIGIN}/connexion?erreur=session`)
      }
      req.session.user = {
        steamid: user.steamid,
        name: user.name,
        avatar: user.avatar,
        role: user.role,
      }
      req.session.save(() => res.redirect(`${env.FRONTEND_ORIGIN}${next}`))
    })
  } catch (error) {
    console.error('[auth] verify error:', error)
    res.redirect(`${env.FRONTEND_ORIGIN}/connexion?erreur=reseau`)
  }
})

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.clearCookie('bcavenor.sid')
    res.json({ ok: true })
  })
})

router.get('/me', async (req, res) => {
  if (!req.session?.user) {
    return res.status(401).json({ authenticated: false })
  }
  const user = await getUser(req.session.user.steamid)
  if (!user) {
    req.session.destroy(() => {})
    return res.status(401).json({ authenticated: false })
  }
  res.json({
    authenticated: true,
    user: {
      steamid: user.steamid,
      name: user.name,
      avatar: user.avatar,
      role: user.role,
      createdAt: user.created_at,
    },
  })
})

router.get('/config', (_req, res) => {
  res.json({ steamLoginUrl: '/api/auth/steam', steamEndpoint: STEAM_LOGIN_ENDPOINT })
})

export default router
