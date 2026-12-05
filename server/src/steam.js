/**
 * Authentification Steam via OpenID 2.0, sans dépendance externe.
 *
 * Flux :
 *  1. buildLoginUrl()      — URL de redirection vers Steam
 *  2. verifyCallback()     — vérification `check_authentication` auprès de Steam
 *  3. extractSteamId()     — extraction du SteamID64 depuis claimed_id
 *
 * Steam référence : https://steamcommunity.com/openid
 */
const STEAM_OPENID_ENDPOINT = 'https://steamcommunity.com/openid/login'
const STEAM_ID_PATTERN = /^https?:\/\/steamcommunity\.com\/openid\/id\/(\d{17})$/

const BASE_PARAMS = {
  'openid.ns': 'http://specs.openid.net/auth/2.0',
  'openid.realm': '',
  'openid.mode': 'checkid_setup',
  'openid.return_to': '',
  'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
  'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
}

export function buildLoginUrl(returnTo, realm) {
  const params = new URLSearchParams({
    ...BASE_PARAMS,
    'openid.return_to': returnTo,
    'openid.realm': realm,
  })
  return `${STEAM_OPENID_ENDPOINT}?${params.toString()}`
}

/**
 * Vérifie la réponse Steam auprès du endpoint OpenID (mode check_authentication).
 * Retourne le SteamID64 si valide, sinon null.
 */
export async function verifyCallback(query, expectedReturnTo) {
  if (!query || query['openid.mode'] !== 'id_res') return null

  if (query['openid.return_to'] !== expectedReturnTo) return null
  if (query['openid.op_endpoint'] && query['openid.op_endpoint'] !== STEAM_OPENID_ENDPOINT) return null

  const body = new URLSearchParams()
  for (const [key, value] of Object.entries(query)) {
    if (key.startsWith('openid.')) {
      body.append(
        key,
        key === 'openid.mode' ? 'check_authentication' : String(value),
      )
    }
  }

  const response = await fetch(STEAM_OPENID_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: body.toString(),
  })
  if (!response.ok) return null

  const text = await response.text()
  if (!/is_valid\s*:\s*true/i.test(text)) return null

  return extractSteamId(query['openid.claimed_id'])
}

export function extractSteamId(claimedId) {
  if (typeof claimedId !== 'string') return null
  const match = claimedId.match(STEAM_ID_PATTERN)
  return match ? match[1] : null
}

/** Profil Steam (avatar, pseudo) — nécessite STEAM_API_KEY. Retourne null sinon. */
export async function fetchSteamProfile(steamId, apiKey) {
  if (!apiKey) return null
  try {
    const url = `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=${encodeURIComponent(apiKey)}&steamids=${encodeURIComponent(steamId)}`
    const res = await fetch(url)
    if (!res.ok) return null
    const data = await res.json()
    return data?.response?.players?.[0] ?? null
  } catch {
    return null
  }
}
