export const magicCategories = ['Offensive', 'Défensive', 'Support', 'Spéciale']

export const magies = [
  {
    id: 'magie-des-flammes',
    name: 'Magie des Flammes',
    category: 'Offensive',
    rarity: 'Commune',
    accent: 'var(--red)',
    tagline: 'La colère du feu, domptée par la volonté.',
    description:
      'La plus répandue des magies offensives. Elle canalise le mana en braises et en gerbes ardentes dont l’intensité dépend du tempérament du mage. Les flammes d’Avenor ne brûlent que ce que leur porteur juge digne de l’être : c’est une magie de jugement autant que de destruction.',
    spells: [
      { name: 'Serment de Braise', rank: 'Sceau d’Argent', text: 'Enveloppe les armes du mage d’une flamme persistante qui ignore les armures légères.' },
      { name: 'Éruption du Jugement', rank: 'Sceau d’Or', text: 'Colonne de feu surgissant du sol en un cercle parfait autour de la cible désignée.' },
      { name: 'Phénix de Cendre', rank: 'Sceau d’Or', text: 'Construit un oiseau de flamme qui se reforme tant que son invocateur reste debout.' },
    ],
    strengths: ['Dégâts soutenus', 'Contrôle de zone', 'Intimidation'],
    weaknesses: ['Gourmande en mana', 'Vulnérable face aux magies d’eau'],
  },
  {
    id: 'magie-de-l-ombre',
    name: 'Magie de l’Ombre',
    category: 'Spéciale',
    rarity: 'Rare',
    accent: 'var(--violet-deep)',
    tagline: 'Ce que la lumière ne montre pas t’appartient.',
    description:
      'Magie de discrétion et de déplacement. Le mage tisse des passages dans les ombres, lie les silhouettes ennemies et frappe depuis des angles impossibles. Redoutée des renégats, car la Veille Astrale l’emploie pour les traquer sans bruit.',
    spells: [
      { name: 'Pas du Silence', rank: 'Sceau d’Argent', text: 'Permet de se déplacer d’une ombre à une autre dans un rayon de dix pas.' },
      { name: 'Lien Crépusculaire', rank: 'Sceau d’Argent', text: 'Immobilise une silhouette ennemie tant que le mage maintient sa concentration.' },
      { name: 'Vœu de la Douzième Heure', rank: 'Sceau d’Or', text: 'Plonge le champ de bataille dans une nuit artificielle où seul le mage voit.' },
    ],
    strengths: ['Mobilité', 'Infiltration', 'Contrôle individuel'],
    weaknesses: ['Faible en plein jour', 'Dégâts directs limités'],
  },
  {
    id: 'magie-de-la-tempete',
    name: 'Magie de la Tempête',
    category: 'Offensive',
    rarity: 'Rare',
    accent: 'var(--cyan)',
    tagline: 'Le ciel entier comme arme.',
    description:
      'Vent, éclairs et pluies acérées : la Magie de la Tempête domine les grands espaces. Les mages de la Veille Astrale l’utilisent pour balayer les retranchements renégats, tandis que les tacticiens l’apprécient pour remodeler le terrain en quelques secondes.',
    spells: [
      { name: 'Serre du Zéphyr', rank: 'Sceau d’Argent', text: 'Lame de vent comprimé capable de trancher la pierre à distance.' },
      { name: 'Cage d’Éclairs', rank: 'Sceau d’Or', text: 'Dôme orageux qui foudroie quiconque tente de le franchir.' },
      { name: 'Chant des Quatre Vents', rank: 'Sceau d’Or', text: 'Élève toute l’équipe alliée et dévie les projectiles pendant une minute.' },
    ],
    strengths: ['Contrôle de zone', 'Polyvalence', 'Buff d’équipe'],
    weaknesses: ['Imprécise en intérieur', 'Longue à canaliser'],
  },
  {
    id: 'magie-cristalline',
    name: 'Magie Cristalline',
    category: 'Défensive',
    rarity: 'Rare',
    accent: 'var(--violet)',
    tagline: 'La patience taillée en diamant.',
    description:
      'Le mage façonne des structures de cristal de mana : murs, lames, prisons. Les cristaux absorbent une partie des sorts adverses et les restituent sous forme d’éclats. C’est la magie des gardiens de l’Arène des Trois Feuilles.',
    spells: [
      { name: 'Bulwark du Veilleur', rank: 'Sceau d’Argent', text: 'Mur de cristal qui absorbe un sort de rang inférieur ou égal.' },
      { name: 'Jardin des Lames', rank: 'Sceau d’Or', text: 'Champ de cristaux affleurants qui blessent et ralentissent les intrus.' },
      { name: 'Écrin Éternel', rank: 'Sceau d’Or', text: 'Cercueil de cristal protégeant un allié inconscient pendant l’extraction.' },
    ],
    strengths: ['Absorption de sorts', 'Défense de zone', 'Contrôle du terrain'],
    weaknesses: ['Peu mobile', 'Cristaux fragiles aux vibrations'],
  },
  {
    id: 'magie-curative',
    name: 'Magie Curative',
    category: 'Support',
    rarity: 'Rare',
    accent: 'var(--gold)',
    tagline: 'Coudre les chairs, apaiser le mana blessé.',
    description:
      'Rare et précieuse, la Magie Curative répare les blessures et réaligne les circuits de mana endommagés. Les mages guérisseurs sont sous la protection directe des quatre guildes : en toucher un est une déclaration de guerre au royaume entier.',
    spells: [
      { name: 'Fil de Lune', rank: 'Sceau d’Argent', text: 'Referme les plaies superficielles en quelques secondes.' },
      { name: 'Bain d’Aurore', rank: 'Sceau d’Or', text: 'Zone de régénération qui soigne toute l’équipe au fil du combat.' },
      { name: 'Pacte du Second Souffle', rank: 'Sceau d’Or', text: 'Ranime un allié à l’article de la mort, au prix du mana du guérisseur.' },
    ],
    strengths: ['Soutien vital', 'Indispensable en escouade', 'Protection institutionnelle'],
    weaknesses: ['Aucune offensive', 'Consomme énormément de mana'],
  },
  {
    id: 'magie-des-runes',
    name: 'Magie des Runes',
    category: 'Support',
    rarity: 'Rare',
    accent: 'var(--cyan)',
    tagline: 'Écrire le sort avant de le lancer.',
    description:
      'Magie d’artificier et d’ingénieur : le mage grave des runes de mana qui s’activent plus tard — pièges, sceaux de renforcement, cercles de téléportation. Une préparation minutieuse vaut mieux qu’une improvisation éclatante.',
    spells: [
      { name: 'Glyphes Jumeaux', rank: 'Sceau d’Argent', text: 'Deux runes liées : ce qui entre dans l’une ressort de l’autre.' },
      { name: 'Sceau de Fournaise', rank: 'Sceau d’Or', text: 'Amplifie durablement la puissance d’un sort allié posé dessus.' },
      { name: 'Cercle du Retour', rank: 'Sceau d’Or', text: 'Téléportation de l’escouade vers une rune ancrée au préalable.' },
    ],
    strengths: ['Préparation', 'Utilitaires innombrables', 'Synergie d’équipe'],
    weaknesses: ['Temps de mise en place', 'Faible en duel improvisé'],
  },
  {
    id: 'magie-du-neant',
    name: 'Magie du Néant',
    category: 'Spéciale',
    rarity: 'Légendaire',
    accent: 'var(--red)',
    tagline: 'Le silence entre deux mots.',
    description:
      'Annuler, absorber, dissoudre. La Magie du Néant dévore le mana adverse et réduit les sorts à rien. Ses porteurs sont systématiquement inscrits au registre des Sceaux Arcanes et suivis de près par le Conclave, car elle frôle l’interdit.',
    spells: [
      { name: 'Parole Effacée', rank: 'Sceau d’Or', text: 'Annule un sort en cours d’incantation dans un rayon de vingt pas.' },
      { name: 'Gouffre Assagi', rank: 'Sceau d’Arcane', text: 'Aspire temporairement le mana d’une zone entière, alliés compris.' },
      { name: 'Dernière Page', rank: 'Sceau d’Arcane', text: 'Rituel interdit : dissout un enchantement permanent, quel qu’en soit le coût.' },
    ],
    strengths: ['Anti-mage redoutable', 'Annulation de sorts', 'Dissolution d’enchantements'],
    weaknesses: ['Surveillance du Conclave', 'Aucune utilité contre les armes physiques'],
  },
  {
    id: 'magie-de-l-aube',
    name: 'Magie de l’Aube',
    category: 'Spéciale',
    rarity: 'Légendaire',
    accent: 'var(--gold)',
    tagline: 'La première lumière, celle qui chasse les ombres.',
    description:
      'Magie de purification héritée des fondateurs d’Avenor. Elle purge les corruptions de grimoires, scelle les renégats et illumine les zones de mana stagnante. Seuls quelques mages par génération voient leur affinité s’éveiller à l’Aube.',
    spells: [
      { name: 'Éveil du Jour', rank: 'Sceau d’Argent', text: 'Révèle les illusions et les formes cachées dans un rayon large.' },
      { name: 'Lueur du Serment', rank: 'Sceau d’Or', text: 'Purifie une corruption de grimoire naissante avant qu’elle ne s’installe.' },
      { name: 'Couronne d’Aurore', rank: 'Sceau d’Arcane', text: 'Scelle un renégat dans une prison de lumière en attendant son jugement.' },
    ],
    strengths: ['Anti-corruption', 'Contre des renégats', 'Prestige immense'],
    weaknesses: ['Éveil extrêmement rare', 'Surchauffe en usage prolongé'],
  },
]
