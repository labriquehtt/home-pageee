export interface Question {
  question: string
  answers: [string, string, string]   // index 0 = bonne réponse
  explanation: string
}

export const QUESTIONS: Question[] = [
  {
    question: 'Qu\'est-ce que le SEO ?',
    answers: ['Référencement naturel sur Google', 'Un type de publicité payante', 'Un réseau social professionnel'],
    explanation: 'Le SEO = être trouvé gratuitement sur Google !',
  },
  {
    question: 'Google Business, c\'est quoi ?',
    answers: ['Une fiche gratuite sur Google Maps', 'Un logiciel de comptabilité', 'Un service d\'e-mailing'],
    explanation: 'Google Business = visibilité locale gratuite.',
  },
  {
    question: 'Un site web peut augmenter les clients de combien ?',
    answers: ['Jusqu\'à +80% de visibilité locale', 'Environ +10% par an', 'Ça ne change rien'],
    explanation: '80% des gens cherchent en ligne avant d\'acheter !',
  },
  {
    question: 'C\'est quoi un taux de conversion ?',
    answers: ['Le % de visiteurs qui passent à l\'action', 'Le coût d\'un clic sur une pub', 'La vitesse de chargement du site'],
    explanation: 'Convertir = transformer un visiteur en client.',
  },
  {
    question: 'Quelle part des recherches locales sont faites sur mobile ?',
    answers: ['Plus de 60%', 'Environ 20%', 'Moins de 10%'],
    explanation: '60%+ des recherches locales viennent du mobile !',
  },
  {
    question: 'C\'est quoi une landing page ?',
    answers: ['Une page dédiée à convertir un visiteur', 'La page d\'accueil du site', 'Un formulaire de contact'],
    explanation: 'Landing page = page pensée pour faire agir le visiteur.',
  },
  {
    question: 'Qu\'est-ce que le référencement payant (SEA) ?',
    answers: ['Des annonces payantes en haut de Google', 'Un optimisation du code du site', 'La création de contenu régulier'],
    explanation: 'SEA = apparaître en haut de Google en payant par clic.',
  },
  {
    question: 'Un site lent perd combien de visiteurs ?',
    answers: ['53% partent si > 3 secondes', 'Moins de 5% partent', 'La vitesse n\'a pas d\'impact'],
    explanation: 'La rapidité du site = clients qui restent ou partent.',
  },
  {
    question: 'C\'est quoi l\'e-réputation ?',
    answers: ['L\'image d\'une entreprise en ligne', 'Un logiciel d\'emailing', 'Un type de publicité TV'],
    explanation: '88% des gens font confiance aux avis en ligne !',
  },
  {
    question: 'Combien d\'entreprises n\'ont pas de site web ?',
    answers: ['Environ 35% des PME françaises', 'Moins de 5%', 'Presque toutes en ont un'],
    explanation: 'Énorme opportunité de se démarquer de la concurrence !',
  },
  {
    question: 'C\'est quoi le "responsive design" ?',
    answers: ['Un site qui s\'adapte à tous les écrans', 'Un design coloré et animé', 'Un site avec beaucoup de pages'],
    explanation: 'Responsive = parfait sur mobile, tablette et PC.',
  },
  {
    question: 'Quel % des clients cherchent une entreprise sur Google avant d\'y aller ?',
    answers: ['Plus de 90%', 'Environ 40%', 'Moins de 25%'],
    explanation: '90%+ vérifient en ligne avant de se déplacer !',
  },
  {
    question: 'C\'est quoi les "avis Google" ?',
    answers: ['Des notes laissées par les clients sur Google', 'Des publicités Google gratuites', 'Un rapport de performance du site'],
    explanation: 'Les avis Google = preuve sociale = plus de confiance.',
  },
  {
    question: 'C\'est quoi un CTA (call to action) ?',
    answers: ['Un bouton qui incite à agir', 'Un logo animé', 'Une page de tarifs'],
    explanation: 'CTA = "Appelez maintenant", "Devis gratuit", etc.',
  },
  {
    question: 'Qu\'est-ce que le marketing de contenu ?',
    answers: ['Créer du contenu utile pour attirer des clients', 'Imprimer des flyers', 'Faire des publicités radio'],
    explanation: 'Blog, vidéos, posts = attirer des clients naturellement.',
  },
  {
    question: 'Combien coûte une fiche Google Business ?',
    answers: ['C\'est totalement gratuit', '50€/mois', '200€ à la création'],
    explanation: 'Google Business = outil gratuit et très puissant !',
  },
  {
    question: 'C\'est quoi le "trafic organique" ?',
    answers: ['Visiteurs venant de Google sans payer', 'Visiteurs venant des pubs payantes', 'Visiteurs de votre quartier'],
    explanation: 'Trafic organique = visiteurs gratuits grâce au SEO.',
  },
  {
    question: 'Une refonte de site web peut augmenter les leads de combien ?',
    answers: ['Jusqu\'à +200% selon les études', 'Maximum +5%', 'Ça ne change rien aux leads'],
    explanation: 'Un bon site = machine à générer des contacts !',
  },
  {
    question: 'C\'est quoi un "backlink" en SEO ?',
    answers: ['Un lien d\'un autre site vers le vôtre', 'Un lien cassé sur votre site', 'Un lien vers les réseaux sociaux'],
    explanation: 'Les backlinks renforcent votre autorité sur Google.',
  },
  {
    question: 'Pourquoi les réseaux sociaux aident le référencement ?',
    answers: ['Ils amènent du trafic et de la notoriété', 'Ils remplacent complètement le SEO', 'Ils n\'ont aucun impact sur Google'],
    explanation: 'Réseaux sociaux + SEO = stratégie digitale complète.',
  },
  {
    question: 'C\'est quoi un tunnel de vente (funnel) ?',
    answers: ['Le parcours du prospect jusqu\'à l\'achat', 'Un système de paiement en ligne', 'Un type de publicité Instagram'],
    explanation: 'Funnel = attirer → convaincre → convertir → fidéliser.',
  },
  {
    question: 'Qu\'est-ce que le "bounce rate" (taux de rebond) ?',
    answers: ['% de visiteurs qui quittent sans interagir', 'Le nombre de clics sur une pub', 'La fréquence de publication sur les réseaux'],
    explanation: 'Taux de rebond élevé = site peu engageant ou mal ciblé.',
  },
  {
    question: 'C\'est quoi l\'UX Design ?',
    answers: ['Concevoir une expérience agréable pour l\'utilisateur', 'Le style graphique d\'un logo', 'Un outil de gestion des réseaux sociaux'],
    explanation: 'UX = l\'utilisateur doit trouver ce qu\'il cherche facilement.',
  },
  {
    question: 'Pourquoi avoir un blog sur son site web ?',
    answers: ['Améliorer le SEO et attirer du trafic gratuit', 'Pour afficher ses tarifs', 'Pour remplacer les réseaux sociaux'],
    explanation: 'Un blog régulier = plus de visibilité sur Google.',
  },
  {
    question: 'C\'est quoi le "KPI" en marketing digital ?',
    answers: ['Un indicateur clé pour mesurer les performances', 'Un réseau publicitaire concurrent de Google', 'Un type de contrat avec une agence web'],
    explanation: 'KPI = chiffres qui montrent si ta stratégie fonctionne.',
  },
  {
    question: 'Qu\'est-ce que le remarketing ?',
    answers: ['Recibler des visiteurs qui ont déjà visité ton site', 'Envoyer des emails à de nouveaux prospects', 'Créer un nouveau nom de marque'],
    explanation: 'Remarketing = récupérer les visiteurs qui sont partis sans acheter.',
  },
  {
    question: 'C\'est quoi le "CTR" (click-through rate) ?',
    answers: ['Le taux de clic sur un lien ou une pub', 'Le coût total d\'une campagne publicitaire', 'Le nombre d\'abonnés sur Instagram'],
    explanation: 'CTR élevé = ton message attire l\'attention et incite au clic.',
  },
  {
    question: 'Pourquoi la vitesse de chargement est cruciale pour le SEO ?',
    answers: ['Google pénalise les sites lents dans ses résultats', 'Ça n\'a aucun impact sur le référencement', 'Seul le contenu compte pour Google'],
    explanation: 'Google Core Web Vitals = la vitesse est un facteur de classement.',
  },
  {
    question: 'C\'est quoi une stratégie omnicanale ?',
    answers: ['Être présent sur tous les canaux de manière cohérente', 'Vendre uniquement sur un seul réseau social', 'Faire uniquement de la pub en ligne'],
    explanation: 'Omnicanal = même expérience sur web, mobile, réseaux, magasin.',
  },
  {
    question: 'Qu\'est-ce que le "social proof" (preuve sociale) ?',
    answers: ['Avis, témoignages et références qui rassurent les clients', 'Une publicité payante sur Facebook', 'Le nombre de pages de ton site'],
    explanation: '92% des consommateurs lisent les avis avant d\'acheter.',
  },
  {
    question: 'C\'est quoi un pixel Facebook (Meta Pixel) ?',
    answers: ['Un code qui suit les visiteurs pour cibler les pubs', 'Un filtre photo pour Instagram', 'Un bouton de partage sur Facebook'],
    explanation: 'Meta Pixel = comprendre qui visite ton site pour mieux cibler.',
  },
  {
    question: 'Quel est le meilleur moment pour envoyer un email marketing ?',
    answers: ['Mardi ou jeudi matin selon les études', 'Vendredi soir après 22h', 'Le 1er janvier'],
    explanation: 'Les taux d\'ouverture sont meilleurs en semaine le matin.',
  },
  {
    question: 'C\'est quoi le "personal branding" ?',
    answers: ['Construire sa réputation et son image personnelle en ligne', 'Créer un logo pour son entreprise', 'Faire de la pub sur ses réseaux personnels'],
    explanation: 'Personal branding = les gens achètent d\'abord la personne.',
  },
  {
    question: 'Pourquoi l\'email marketing reste très efficace ?',
    answers: ['ROI moyen de 42€ pour 1€ investi', 'C\'est gratuit et sans effort', 'Il remplace complètement les réseaux sociaux'],
    explanation: 'L\'email = canal le plus rentable du marketing digital.',
  },
  {
    question: 'C\'est quoi le "netlinking" en SEO ?',
    answers: ['Obtenir des liens d\'autres sites vers le sien', 'Mettre des liens vers d\'autres sites', 'Créer des liens dans le menu de navigation'],
    explanation: 'Plus tu as de liens de qualité = plus Google te fait confiance.',
  },
]

/** Retourne une question avec réponses mélangées + index de la bonne réponse */
export function getRandomQuestion(): {
  question: string
  shuffledAnswers: string[]
  correctIndex: number
  explanation: string
} {
  const q = QUESTIONS[Math.floor(Math.random() * QUESTIONS.length)]
  // Mélange les réponses (Fisher-Yates)
  const arr = [...q.answers]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  const correctIndex = arr.indexOf(q.answers[0])
  return {
    question: q.question,
    shuffledAnswers: arr,
    correctIndex,
    explanation: q.explanation,
  }
}
