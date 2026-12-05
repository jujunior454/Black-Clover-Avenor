import fs from 'node:fs'
import path from 'node:path'
import env from './config.js'

/**
 * Couche d'accès aux données — deux drivers au choix via DB_DRIVER :
 *  - "mysql"  : MySQL / MariaDB en production (voir schema.sql à importer)
 *  - "sqlite" : fichier local, pour développer et tester sans serveur MySQL
 *
 * Toutes les fonctions sont asynchrone pour garder la même signature.
 */

let mysqlPool = null
let sqlite = null

const SQL = {
  mysql: {
    upsertUser: `INSERT INTO users (steamid, name, avatar, role, created_at, last_login_at)
      VALUES (?, ?, ?, ?, NOW(), NOW())
      ON DUPLICATE KEY UPDATE name = VALUES(name), avatar = VALUES(avatar), last_login_at = NOW()`,
    getUser: 'SELECT steamid, name, avatar, role, created_at, last_login_at FROM users WHERE steamid = ?',
    setRole: 'UPDATE users SET role = ? WHERE steamid = ?',
    createCandidature: `INSERT INTO candidatures (steamid, pseudo_rp, age, experience, disponibilites, motivation, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 'pending', NOW(), NOW())`,
    latestCandidature: `SELECT id, steamid, pseudo_rp, age, experience, disponibilites, motivation, status, admin_note, created_at, updated_at
      FROM candidatures WHERE steamid = ? ORDER BY id DESC LIMIT 1`,
    listCandidatures: `SELECT id, steamid, pseudo_rp, age, experience, disponibilites, motivation, status, admin_note, created_at, updated_at
      FROM candidatures ORDER BY FIELD(status, 'pending', 'accepted', 'refused'), id DESC LIMIT 200`,
    updateCandidature: 'UPDATE candidatures SET status = ?, admin_note = ?, updated_at = NOW() WHERE id = ?',
  },
  sqlite: {
    upsertUser: `INSERT INTO users (steamid, name, avatar, role, created_at, last_login_at)
      VALUES (?, ?, ?, ?, strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'))
      ON CONFLICT(steamid) DO UPDATE SET name = excluded.name, avatar = excluded.avatar, last_login_at = excluded.last_login_at`,
    getUser: 'SELECT steamid, name, avatar, role, created_at, last_login_at FROM users WHERE steamid = ?',
    setRole: 'UPDATE users SET role = ? WHERE steamid = ?',
    createCandidature: `INSERT INTO candidatures (steamid, pseudo_rp, age, experience, disponibilites, motivation, status, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, 'pending', strftime('%Y-%m-%dT%H:%M:%fZ','now'), strftime('%Y-%m-%dT%H:%M:%fZ','now'))`,
    latestCandidature: `SELECT id, steamid, pseudo_rp, age, experience, disponibilites, motivation, status, admin_note, created_at, updated_at
      FROM candidatures WHERE steamid = ? ORDER BY id DESC LIMIT 1`,
    listCandidatures: `SELECT id, steamid, pseudo_rp, age, experience, disponibilites, motivation, status, admin_note, created_at, updated_at
      FROM candidatures ORDER BY CASE status WHEN 'pending' THEN 0 WHEN 'accepted' THEN 1 ELSE 2 END, id DESC LIMIT 200`,
    updateCandidature: 'UPDATE candidatures SET status = ?, admin_note = ?, updated_at = strftime(\'%Y-%m-%dT%H:%M:%fZ\',\'now\') WHERE id = ?',
  },
}

async function initMysql() {
  const { default: mysql } = await import('mysql2/promise')
  mysqlPool = mysql.createPool({
    host: env.MYSQL.host,
    port: env.MYSQL.port,
    user: env.MYSQL.user,
    password: env.MYSQL.password,
    database: env.MYSQL.database,
    waitForConnections: true,
    connectionLimit: 10,
  })
  await mysqlPool.query('SELECT 1')
}

async function initSqlite() {
  const { default: BetterSqlite3 } = await import('better-sqlite3')
  const file = path.resolve(env.SQLITE_PATH)
  fs.mkdirSync(path.dirname(file), { recursive: true })
  sqlite = new BetterSqlite3(file)
  sqlite.pragma('journal_mode = WAL')
  sqlite.exec(`
    CREATE TABLE IF NOT EXISTS users (
      steamid TEXT PRIMARY KEY,
      name TEXT,
      avatar TEXT,
      role TEXT NOT NULL DEFAULT 'user',
      created_at TEXT NOT NULL,
      last_login_at TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS candidatures (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      steamid TEXT NOT NULL REFERENCES users(steamid),
      pseudo_rp TEXT NOT NULL,
      age TEXT NOT NULL,
      experience TEXT NOT NULL,
      disponibilites TEXT NOT NULL,
      motivation TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','accepted','refused')),
      admin_note TEXT,
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );
  `)
}

export async function initDb() {
  if (env.DB_DRIVER === 'mysql') {
    await initMysql()
    console.log('[db] MySQL connecté :', `${env.MYSQL.host}:${env.MYSQL.port}/${env.MYSQL.database}`)
  } else {
    await initSqlite()
    console.log('[db] SQLite (dev) :', path.resolve(env.SQLITE_PATH))
  }
}

export async function closeDb() {
  if (mysqlPool) await mysqlPool.end()
  if (sqlite) sqlite.close()
}

function rows(result) {
  if (env.DB_DRIVER === 'mysql') return result[0]
  return result
}

export async function upsertUser(steamid, profile = {}) {
  const name = profile?.personaName ?? null
  const avatar = profile?.avatar ?? null
  if (env.DB_DRIVER === 'mysql') {
    await mysqlPool.query(SQL.mysql.upsertUser, [steamid, name, avatar, 'user'])
  } else {
    sqlite.prepare(SQL.sqlite.upsertUser).run(steamid, name, avatar, 'user')
  }
  return getUser(steamid)
}

export async function getUser(steamid) {
  const result =
    env.DB_DRIVER === 'mysql'
      ? await mysqlPool.query(SQL.mysql.getUser, [steamid])
      : sqlite.prepare(SQL.sqlite.getUser).all(steamid)
  return rows(result)[0] ?? null
}

/** Applique le rôle admin selon la allowlist ADMIN_STEAMIDS. Retourne l'utilisateur à jour. */
export async function syncAdminRole(user) {
  const shouldBeAdmin = env.ADMIN_STEAMIDS.includes(user.steamid)
  const targetRole = shouldBeAdmin ? 'admin' : 'user'
  if (user.role !== targetRole) {
    if (env.DB_DRIVER === 'mysql') {
      await mysqlPool.query(SQL.mysql.setRole, [targetRole, user.steamid])
    } else {
      sqlite.prepare(SQL.sqlite.setRole).run(targetRole, user.steamid)
    }
    return { ...user, role: targetRole }
  }
  return user
}

export async function createCandidature(steamid, data) {
  const { pseudoRp, age, experience, disponibilites, motivation } = data
  if (env.DB_DRIVER === 'mysql') {
    await mysqlPool.query(SQL.mysql.createCandidature, [steamid, pseudoRp, age, experience, disponibilites, motivation])
  } else {
    sqlite
      .prepare(SQL.sqlite.createCandidature)
      .run(steamid, pseudoRp, age, experience, disponibilites, motivation)
  }
  return getLatestCandidature(steamid)
}

export async function getLatestCandidature(steamid) {
  const result =
    env.DB_DRIVER === 'mysql'
      ? await mysqlPool.query(SQL.mysql.latestCandidature, [steamid])
      : sqlite.prepare(SQL.sqlite.latestCandidature).all(steamid)
  return rows(result)[0] ?? null
}

export async function listCandidatures() {
  const result =
    env.DB_DRIVER === 'mysql'
      ? await mysqlPool.query(SQL.mysql.listCandidatures)
      : sqlite.prepare(SQL.sqlite.listCandidatures).all()
  return rows(result)
}

export async function updateCandidature(id, status, adminNote) {
  if (env.DB_DRIVER === 'mysql') {
    await mysqlPool.query(SQL.mysql.updateCandidature, [status, adminNote ?? null, id])
  } else {
    sqlite.prepare(SQL.sqlite.updateCandidature).run(status, adminNote ?? null, id)
  }
}
