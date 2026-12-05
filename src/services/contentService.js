import { magies } from '../data/magies'
import { grimoires } from '../data/grimoires'
import { guildes } from '../data/guildes'
import { personnages } from '../data/personnages'
import { actualites } from '../data/actualites'

/**
 * Couche d'accès aux contenus.
 *
 * Aujourd'hui : lecture des données locales de `src/data/` avec une latence
 * simulée minimale (0 ms) pour exercer les états de chargement.
 *
 * À connecter plus tard : renseigner `VITE_API_URL` pour que chaque
 * `getAll` tente d'abord un GET `<VITE_API_URL>/<ressource>` avant de
 * retomber sur les données locales. Le reste de l'application ne connaît
 * que ces fonctions — brancher une vraie API ne demandera aucune
 * modification des pages ni des composants.
 */
const API_URL = import.meta.env.VITE_API_URL || ''

const collections = {
  magies,
  grimoires,
  guildes,
  personnages,
  actualites,
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

async function fromApi(resource) {
  if (!API_URL) return null
  try {
    const res = await fetch(`${API_URL.replace(/\/$/, '')}/${resource}`)
    if (!res.ok) return null
    return await res.json()
  } catch {
    return null
  }
}

async function getAll(resource) {
  const remote = await fromApi(resource)
  if (remote) return remote
  await delay(120)
  return collections[resource] ?? []
}

export function getContent(resource) {
  return getAll(resource)
}

export function getById(resource, id) {
  return getAll(resource).then((items) => items.find((item) => item.id === id) ?? null)
}

export const contentService = {
  getMagies: () => getAll('magies'),
  getGrimoires: () => getAll('grimoires'),
  getGuildes: () => getAll('guildes'),
  getPersonnages: () => getAll('personnages'),
  getActualites: () => getAll('actualites'),
  getMagie: (id) => getById('magies', id),
  getGrimoire: (id) => getById('grimoires', id),
  getGuilde: (id) => getById('guildes', id),
  getPersonnage: (id) => getById('personnages', id),
  getActualite: (id) => getById('actualites', id),
}
