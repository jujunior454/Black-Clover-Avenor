export const grimoireCategories = ['Éveil', 'Sceau d’Argent', 'Sceau d’Or', 'Sceau d’Arcane', 'Corrompu']

export const grimoires = [
  {
    id: 'grimoire-de-l-eveil',
    name: 'Grimoire de l’Éveil',
    category: 'Éveil',
    rarity: 'Commun',
    accent: 'var(--violet)',
    tagline: 'Le premier volume, remis lors de la Cérémonie d’Attribution.',
    description:
      'Tout mage commence par un Grimoire de l’Éveil : un ouvrage mince à couverture de toile violet dont les pages quasi vierges attendent les sorts à venir. Il grandit avec son porteur — à mesure que les sorts s’inscrivent, la couverture durcit et le trèfle gravé gagne en relief.',
    traits: [
      { label: 'Pages initiales', value: 20 },
      { label: 'Capacité de sorts', value: 35 },
      { label: 'Résonance de mana', value: 40 },
      { label: 'Évolution', value: 90 },
    ],
    notes: 'Un grimoire de l’Éveil qui atteint sa pleine capacité déclenche un rite de promotion devant le Conclave.',
  },
  {
    id: 'grimoire-sceau-argent',
    name: 'Grimoire au Sceau d’Argent',
    category: 'Sceau d’Argent',
    rarity: 'Peu commun',
    accent: 'var(--cyan)',
    tagline: 'L’ouvrage de travail des mages confirmés.',
    description:
      'Relié d’un cuir gris-argent orné d’un trèfle à trois feuilles, le Grimoire au Sceau d’Argent autorise l’usage courant des sorts de guerre modérés. La majorité des mages de guilde portent ce rang, gage de confiance du Conclave.',
    traits: [
      { label: 'Pages initiales', value: 60 },
      { label: 'Capacité de sorts', value: 60 },
      { label: 'Résonance de mana', value: 60 },
      { label: 'Évolution', value: 65 },
    ],
    notes: 'Son sceau d’Argent s’active à voix haute : « Par la foi de ma guilde, je scelle. »',
  },
  {
    id: 'grimoire-sceau-or',
    name: 'Grimoire au Sceau d’Or',
    category: 'Sceau d’Or',
    rarity: 'Rare',
    accent: 'var(--gold)',
    tagline: 'L’autorisation de frapper fort — et d’en répondre.',
    description:
      'Couverture dorée, trèfle à quatre feuilles incrustés de mana pur : le Sceau d’Or distingue les mages autorisés à briser les limites ordinaires. Chaque sort libéré sous Sceau d’Or engage la responsabilité de la guilde entière devant le Conclave.',
    traits: [
      { label: 'Pages initiales', value: 85 },
      { label: 'Capacité de sorts', value: 80 },
      { label: 'Résonance de mana', value: 85 },
      { label: 'Évolution', value: 50 },
    ],
    notes: 'On compte moins de deux cents Sceaux d’Or actifs dans tout le royaume d’Avenor.',
  },
  {
    id: 'grimoire-sceau-arcanique',
    name: 'Grimoire au Sceau d’Arcane',
    category: 'Sceau d’Arcane',
    rarity: 'Légendaire',
    accent: 'var(--red)',
    tagline: 'Cinq feuilles gravées. Un pouvoir qui frôle l’interdit.',
    description:
      'Le summum et la limite : le Grimoire au Sceau d’Arcane porte un trèfle à cinq feuilles, le cinquième étant celui des interdits. Son porteur peut invoquer des sorts capables de remodeler un champ de bataille — sous la surveillance permanente de la Veille Astrale.',
    traits: [
      { label: 'Pages initiales', value: 100 },
      { label: 'Capacité de sorts', value: 95 },
      { label: 'Résonance de mana', value: 100 },
      { label: 'Évolution', value: 30 },
    ],
    notes: 'Trois Sceaux d’Arcane seulement ont été attribués depuis la Fondation. Deux de leurs porteurs sont devenus des légendes ; le troisième, un renégat.',
  },
  {
    id: 'grimoire-corrompu',
    name: 'Grimoire Corrompu',
    category: 'Corrompu',
    rarity: 'Maudit',
    accent: 'var(--red-deep)',
    tagline: 'Les pages qui boivent la lumière.',
    description:
      'Né d’un rituel interdit pratiqué sur un grimoire existant, le Grimoire Corrompu offre une puissance immédiate et dévorante. Les encres noircissent, les sorts changent de nature, et le mage perd lentement le contrôle de son propre ouvrage. Posséder un tel livre est passible de scellement.',
    traits: [
      { label: 'Pages initiales', value: 90 },
      { label: 'Capacité de sorts', value: 70 },
      { label: 'Résonance de mana', value: 95 },
      { label: 'Stabilité', value: 15 },
    ],
    notes: 'Les Grimoires Corrompus confisqués sont enterrés dans la Faille d’Onyx, sous triple sceau.',
  },
  {
    id: 'grimoire-jumele',
    name: 'Grimoire Jumelé',
    category: 'Sceau d’Argent',
    rarity: 'Rare',
    accent: 'var(--violet)',
    tagline: 'Deux mages, un seul livre.',
    description:
      'Phénomène extrêmement rare : un grimoire accepte deux porteurs liés par un serment de sang. Chacun n’en voit que la moitié des pages, mais leurs sorts se renforcent mutuellement lorsqu’ils combattent côte à côte. Séparer les jumeaux affaiblit l’ouvrage de moitié.',
    traits: [
      { label: 'Pages initiales', value: 50 },
      { label: 'Capacité de sorts', value: 55 },
      { label: 'Résonance de mana', value: 70 },
      { label: 'Synergie', value: 100 },
    ],
    notes: 'Le Grimoire Jumelé le plus célèbre appartient aux gardiens de la Prairie Silencieuse.',
  },
  {
    id: 'grimoire-ermite',
    name: 'Grimoire de l’Ermite',
    category: 'Sceau d’Or',
    rarity: 'Rare',
    accent: 'var(--gold)',
    tagline: 'N’appartenir à aucune guilde, répondre de soi seul.',
    description:
      'Certains mages refusent la dette des guildes. Leur grimoire, non marqué du sceau d’un cercle, évolue librement mais sans protection légale : blesser un mage ermite n’engage aucune guilde. Ces solitaires sont redoutés dans l’Arène, où ils ne doivent qu’à eux-mêmes.',
    traits: [
      { label: 'Pages initiales', value: 40 },
      { label: 'Capacité de sorts', value: 75 },
      { label: 'Résonance de mana', value: 75 },
      { label: 'Évolution', value: 85 },
    ],
    notes: 'Le Conclave tient un registre des ermites — moins d’une trentaine à ce jour.',
  },
]
