import { Router } from 'express'
import { createCandidature, getLatestCandidature, listCandidatures, updateCandidature, getUser } from '../db.js'

const router = Router()

const STATUSES = ['pending', 'accepted', 'refused']

function requireAuth(req, res, next) {
  if (!req.session?.user) {
    return res.status(401).json({ error: 'Connexion Steam requise.' })
  }
  next()
}

function requireAdmin(req, res, next) {
  if (!req.session?.user) {
    return res.status(401).json({ error: 'Connexion Steam requise.' })
  }
  if (req.session.user.role !== 'admin') {
    return res.status(403).json({ error: 'Accès réservé aux administrateurs.' })
  }
  next()
}

function validateCandidature(body) {
  const errors = {}
  const { pseudoRp, age, experience, disponibilites, motivation } = body ?? {}
  if (!pseudoRp || typeof pseudoRp !== 'string' || pseudoRp.trim().length < 3 || pseudoRp.length > 64) {
    errors.pseudoRp = 'Pseudo RP requis (3 à 64 caractères).'
  }
  if (!age || typeof age !== 'string' || !/^\d{1,3}$/.test(age.trim()) || Number(age) < 13 || Number(age) > 120) {
    errors.age = 'Âge requis (nombre valide).'
  }
  if (!experience || typeof experience !== 'string' || experience.trim().length < 10 || experience.length > 2000) {
    errors.experience = 'Racontez votre expérience RP (10 caractères minimum).'
  }
  if (!disponibilites || typeof disponibilites !== 'string' || disponibilites.trim().length < 3 || disponibilites.length > 500) {
    errors.disponibilites = 'Indiquez vos disponibilités.'
  }
  if (!motivation || typeof motivation !== 'string' || motivation.trim().length < 30 || motivation.length > 4000) {
    errors.motivation = 'Motivation requise (30 caractères minimum).'
  }
  return errors
}

/** Dernière candidature de l'utilisateur connecté. */
router.get('/me', requireAuth, async (req, res) => {
  const candidature = await getLatestCandidature(req.session.user.steamid)
  res.json({ candidature })
})

/** Soumission d'une candidature / whitelist (utilisateur connecté). */
router.post('/', requireAuth, async (req, res) => {
  const errors = validateCandidature(req.body)
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ error: 'Formulaire invalide.', fields: errors })
  }

  const existing = await getLatestCandidature(req.session.user.steamid)
  if (existing && existing.status === 'pending') {
    return res.status(409).json({
      error: 'Vous avez déjà une candidature en cours de traitement.',
      candidature: existing,
    })
  }

  const { pseudoRp, age, experience, disponibilites, motivation } = req.body
  const candidature = await createCandidature(req.session.user.steamid, {
    pseudoRp: pseudoRp.trim(),
    age: age.trim(),
    experience: experience.trim(),
    disponibilites: disponibilites.trim(),
    motivation: motivation.trim(),
  })
  res.status(201).json({ candidature })
})

/** Liste complète (admins uniquement). */
router.get('/', requireAdmin, async (_req, res) => {
  const candidatures = await Promise.all(
    (await listCandidatures()).map(async (c) => {
      const user = await getUser(c.steamid)
      return { ...c, player: user ? { name: user.name, avatar: user.avatar, role: user.role } : null }
    }),
  )
  res.json({ candidatures })
})

/** Décision sur une candidature (admins uniquement). */
router.patch('/:id', requireAdmin, async (req, res) => {
  const { status, adminNote } = req.body ?? {}
  if (!STATUSES.includes(status)) {
    return res.status(400).json({ error: 'Statut invalide (pending, accepted, refused).' })
  }
  if (adminNote !== undefined && adminNote !== null && (typeof adminNote !== 'string' || adminNote.length > 1000)) {
    return res.status(400).json({ error: 'Note trop longue (1000 caractères max).' })
  }
  await updateCandidature(Number(req.params.id), status, adminNote)
  res.json({ ok: true })
})

export default router
