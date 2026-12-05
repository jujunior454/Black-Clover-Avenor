process.env.SESSION_SECRET = 'test'
process.env.DB_DRIVER = 'sqlite'
process.env.SQLITE_PATH = './data/test.sqlite'
process.env.ADMIN_STEAMIDS = '76561198000000001'

const express = (await import('express')).default
const session = (await import('express-session')).default

const { initDb, closeDb, upsertUser } = await import('../src/db.js')
const candidatureRoutes = (await import('../src/routes/candidatures.js')).default

import { rmSync } from 'node:fs'
rmSync(new URL('../data/test.sqlite', import.meta.url), { force: true })
rmSync(new URL('../data/test.sqlite-wal', import.meta.url), { force: true })
rmSync(new URL('../data/test.sqlite-shm', import.meta.url), { force: true })
await initDb()
await upsertUser('76561198000000001', { personaName: 'AdminTest' })
await upsertUser('76561198000000002', { personaName: 'JoueurTest' })

const app = express()
app.use(express.json())
app.use(session({ secret: 'test', resave: false, saveUninitialized: false, cookie: { httpOnly: true } }))

app.use((req, res, next) => {
  const as = req.query['test-as']
  if (as === 'admin') req.session.user = { steamid: '76561198000000001', role: 'admin' }
  if (as === 'player') req.session.user = { steamid: '76561198000000002', role: 'user' }
  next()
})
app.use('/api/candidatures', candidatureRoutes)

const srv = app.listen(3211)
await new Promise((r) => setTimeout(r, 300))

const base = 'http://localhost:3211/api/candidatures'
const failures = []
const t = async (name, fn) => {
  try { await fn(); console.log('OK  -', name) } catch (e) { console.log('FAIL-', name, '::', e.message); failures.push(name) }
}

const VALID = {
  pseudoRp: 'Elliot', age: '19',
  experience: 'Plusieurs serveurs DarkRP et fantasy.',
  disponibilites: 'Soirs et week-ends',
  motivation: 'Rejoindre une guilde et vivre une vraie histoire de mage à Avenor.',
}

await t('POST candidature valide (joueur connecté) -> 201', async () => {
  const r = await fetch(`${base}?test-as=player`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(VALID) })
  if (r.status !== 201) throw new Error('status ' + r.status + ' : ' + JSON.stringify(await r.json()))
})

await t('POST doublon en attente -> 409', async () => {
  const r = await fetch(`${base}?test-as=player`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(VALID) })
  if (r.status !== 409) throw new Error('status ' + r.status)
})

await t('POST avec champs invalides -> 400 + erreurs de champs', async () => {
  const r = await fetch(`${base}?test-as=player`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ pseudoRp: 'A', age: 'abc', experience: 'court', disponibilites: '', motivation: 'trop court' }) })
  if (r.status !== 400) throw new Error('status ' + r.status)
  const d = await r.json()
  if (!d.fields?.pseudoRp || !d.fields?.age) throw new Error(JSON.stringify(d))
})

await t('GET /api/candidatures (joueur) -> 403', async () => {
  const r = await fetch(`${base}?test-as=player`)
  if (r.status !== 403) throw new Error('status ' + r.status)
})

await t('GET /api/candidatures (admin) -> 200 avec dossiers', async () => {
  const r = await fetch(`${base}?test-as=admin`)
  if (r.status !== 200) throw new Error('status ' + r.status)
  const d = await r.json()
  if (d.candidatures.length !== 1 || !d.candidatures[0].player?.name) throw new Error(JSON.stringify(d))
})

await t('PATCH décision (admin) -> 200 puis statut visible côté joueur', async () => {
  const list = (await (await fetch(`${base}?test-as=admin`)).json()).candidatures
  const r = await fetch(`${base}/${list[0].id}?test-as=admin`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'accepted', adminNote: 'Bienvenue !' }) })
  if (r.status !== 200) throw new Error('status ' + r.status)
  const mine = await (await fetch(`${base}/me?test-as=player`)).json()
  if (mine.candidature.status !== 'accepted') throw new Error(JSON.stringify(mine))
})

await t('PATCH statut invalide -> 400', async () => {
  const r = await fetch(`${base}/1?test-as=admin`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ status: 'hacked' }) })
  if (r.status !== 400) throw new Error('status ' + r.status)
})

srv.close()
await closeDb()
console.log(failures.length === 0 ? 'TOUS LES TESTS ROUTES PROTEGEES PASSENT (7/7)' : failures.length + ' ECHEC(S)')
