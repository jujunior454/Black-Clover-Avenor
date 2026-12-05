export const site = {
  name: 'BLACK CLOVER AVENOR',
  tagline: 'La magie forge les légendes. À toi d’écrire la tienne.',
  description:
    'BLACK CLOVER AVENOR est un projet communautaire francophone inspiré des univers de fantasy magique. Choisis ton grimoire, maîtrise ta magie, rejoins une guilde et grave ton nom dans la légende d’Avenor.',
  discordUrl: import.meta.env.VITE_DISCORD_URL || '#',
  founded: '2025',
}

export const heroStats = [
  { value: '4', label: 'Guildes' },
  { value: '8+', label: 'Types de magie' },
  { value: '20+', label: 'Grimoires répertoriés' },
  { value: '100+', label: 'Membres de la communauté' },
]

export const features = [
  {
    id: 'grimoires',
    title: 'Grimoires',
    text: 'Chaque mage reçoit un grimoire unique qui grandit avec lui. Découvre les rangs, les sceaux et les caractéristiques de chaque ouvrage.',
    accent: 'var(--violet)',
    to: '/grimoires',
  },
  {
    id: 'magies',
    title: 'Magies',
    text: 'Des dizaines d’affinités magiques : feu, tempête, ombre, lumière, runes… Explore la galerie complète et leurs techniques signature.',
    accent: 'var(--red)',
    to: '/magies',
  },
  {
    id: 'guildes',
    title: 'Guildes',
    text: 'Quatre guildes se partagent le royaume d’Avenor. Leurs valeurs, leurs chefs et leurs membres t’attendent — choisis ton camp.',
    accent: 'var(--gold)',
    to: '/guildes',
  },
  {
    id: 'personnages',
    title: 'Personnages',
    text: 'Mages légendaires ou recrues prometteuses : consulte les fiches détaillées des personnages du projet et leurs statistiques.',
    accent: 'var(--cyan)',
    to: '/personnages',
  },
  {
    id: 'univers',
    title: 'Univers',
    text: 'Plonge dans l’histoire du royaume d’Avenor, ses règles de magie, ses lieux emblématiques et les grandes chroniques de sa légende.',
    accent: 'var(--violet)',
    to: '/univers',
  },
  {
    id: 'communaute',
    title: 'Communauté',
    text: 'Événements, rôp, entraide et création : la communauté est le cœur battant du projet. Rejoins le serveur Discord dès maintenant.',
    accent: 'var(--gold)',
    to: '/communaute',
  },
]

export const navLinks = [
  { to: '/', label: 'Accueil' },
  { to: '/univers', label: 'Univers' },
  { to: '/grimoires', label: 'Grimoires' },
  { to: '/magies', label: 'Magies' },
  { to: '/guildes', label: 'Guildes' },
  { to: '/personnages', label: 'Personnages' },
  { to: '/actualites', label: 'Actualités' },
  { to: '/candidature', label: 'Candidature' },
]
