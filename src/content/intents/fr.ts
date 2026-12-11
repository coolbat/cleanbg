import type { IntentBundle } from './types';

// French (vous). Main terms: "supprimer l’arrière-plan", "détourer une image",
// "enlever le fond". See docs/i18n-keywords.md.
export const fr: IntentBundle = {
  fitHeading: 'Idéal pour',
  notFitHeading: 'Mieux vaut une autre page',
  relatedHeading: 'Autres pages',
  faqHeading: 'Questions',
  homeLabel: 'Accueil',
  howToSteps: [
    'Déposez une image sur la page, collez-la ou choisissez un fichier. Plusieurs à la fois, c’est possible.',
    'Patientez un instant pendant que l’IA supprime l’arrière-plan sur votre appareil. Rien n’est envoyé.',
    'Choisissez le fond, la taille et le format. Retouchez les contours au pinceau de masque.',
    'Téléchargez le fichier, ou tous les résultats dans un ZIP.',
  ],
  pages: {
    'remove-bg-alternative': {
      id: 'remove-bg-alternative',
      path: '/remove-bg-alternative',
      preset: 'default',
      navLabel: 'Alternative à remove.bg',
      title: 'Alternative gratuite à remove.bg — détourer sans envoyer la photo',
      description:
        'remove.bg a fermé le 1er décembre 2026. CleanBG est une alternative gratuite pour supprimer l’arrière-plan d’une image dans votre navigateur : sans compte, sans crédits, sans envoi.',
      h1: 'L’alternative gratuite à remove.bg qui tourne dans votre navigateur',
      lead: 'Le site autonome de remove.bg a fermé le 1er décembre 2026. Déposez une image ci-dessous et obtenez le même PNG transparent en résolution d’origine, sans compte, sans crédits et sans rien envoyer. L’IA tourne sur votre appareil.',
      fit: 'Les détourages que vous faisiez sur remove.bg : photos produit, portraits, animaux et logos. Et des lots entiers dans un ZIP, sans payer à l’image.',
      notFit: 'Appeler une API depuis un script : CleanBG n’a pas d’API, et celle de remove.bg est passée chez Leonardo.Ai. Si vous travaillez déjà dans Canva, son effaceur d’arrière-plan est plus direct.',
      caution: 'CleanBG est un projet indépendant, sans lien avec remove.bg, Canva ou Leonardo.Ai.',
      comparison: {
        heading: 'remove.bg, Canva et CleanBG comparés',
        columns: ['', 'remove.bg', 'Effaceur d’arrière-plan Canva', 'CleanBG'],
        rows: [
          { label: 'Statut', cells: ['Fermé depuis le 1er décembre 2026', 'Dans l’éditeur Canva', 'Application web gratuite, installable'] },
          {
            label: 'Prix',
            cells: ['Aperçu gratuit en basse résolution ; HD avec crédits', 'Gratuit la première fois, puis Canva Pro', 'Gratuit, sans limite quotidienne'],
          },
          { label: 'Compte', cells: ['Nécessaire pour la HD', 'Compte Canva', 'Inutile'] },
          { label: 'Où la photo est traitée', cells: ['Serveurs de remove.bg', 'Serveurs de Canva', 'Dans votre navigateur, sur votre appareil'] },
          { label: 'API', cells: ['Arrêtée ; transférée à Leonardo.Ai', 'Produit séparé (Leonardo.Ai)', 'Pas d’API'] },
          { label: 'Hors ligne', cells: ['Non', 'Non', 'Oui, après le premier téléchargement'] },
        ],
        note: 'Informations sur remove.bg et Canva issues du [centre d’aide Canva](https://www.canva.com/help/removebg-migrated-to-canva/) et des pages de détourage de Canva, vérifiées en décembre 2026.',
      },
      faqs: [
        {
          question: 'remove.bg a vraiment fermé ?',
          answer:
            'Oui. Le site autonome n’est plus accessible depuis le 1er décembre 2026 à 9 h (heure de Paris). La suppression d’arrière-plan a rejoint l’éditeur Canva, et l’API en libre-service est passée chez Leonardo.Ai.',
        },
        {
          question: 'Que sont devenus mes crédits remove.bg ?',
          answer:
            'D’après le centre d’aide Canva, les crédits à l’unité non utilisés ont expiré le 1er décembre 2026. CleanBG ne fonctionne pas avec des crédits : rien ne peut s’épuiser.',
        },
        {
          question: 'Le détourage est-il aussi bon que remove.bg ?',
          answer:
            'Pour les personnes, les produits et les animaux, le résultat est équivalent sur la plupart des photos, cheveux compris. Le mode Qualité fait un second passage et le pinceau de masque corrige le reste. Le verre, la fumée et les fils très fins restent difficiles pour tous les outils.',
        },
        {
          question: 'Puis-je traiter beaucoup de photos d’un coup ?',
          answer:
            'Oui. Déposez de nombreux fichiers ensemble : ils sont traités à la suite dans cet onglet, puis téléchargés en ZIP. Aucun coût à l’image, puisque c’est votre appareil qui calcule.',
        },
      ],
    },
    'white-background': {
      id: 'white-background',
      path: '/white-background',
      preset: 'white',
      navLabel: 'Fond blanc',
      title: 'Mettre une photo sur fond blanc — blanc pur, sans envoi',
      description:
        'Supprimez l’arrière-plan et exportez un JPG sur fond blanc pur (#FFFFFF) depuis votre appareil. Format carré en option pour les photos produit. Rien n’est envoyé.',
      h1: 'Placez votre sujet sur un fond blanc pur',
      lead: 'Le détourage reste dans cet onglet. Le téléchargement est par défaut un JPG carré sur fond blanc. Décochez « Format carré » pour garder le cadrage d’origine.',
      fit: 'Photos produit, photos de profil et visuels d’annonces qui demandent un fond blanc uni.',
      notFit: 'Des visuels qui doivent garder une vraie transparence. Utilisez plutôt [PNG transparent](/transparent-png).',
      faqs: [
        {
          question: 'Le blanc est-il exactement #FFFFFF ?',
          answer: 'Oui. Les zones vides sont remplies en #FFFFFF avant l’encodage JPG. Le JPG ne gère pas la transparence : ce blanc fait partie du fichier.',
        },
        {
          question: 'Ma photo respecte-t-elle ainsi les règles de ma boutique ?',
          answer: 'Vous obtenez le fond blanc et, si besoin, un format carré. L’outil ne vérifie ni la taille minimale, ni la part occupée par le produit, ni les règles actuelles de chaque plateforme.',
        },
        {
          question: 'La photo est-elle envoyée ?',
          answer: 'Non. Le modèle tourne dans le navigateur, le JPG est assemblé en mémoire puis téléchargé sur votre appareil.',
        },
      ],
    },
    'transparent-png': {
      id: 'transparent-png',
      path: '/transparent-png',
      preset: 'transparent',
      navLabel: 'PNG transparent',
      title: 'Créer un PNG transparent — enlever le fond d’une image sans l’envoyer',
      description:
        'Transformez une photo en PNG à fond transparent dans le navigateur. Vérifiez le détourage sur blanc et sur noir avant de télécharger. Le fichier ne quitte pas votre appareil.',
      h1: 'Téléchargez un PNG avec une vraie couche alpha',
      lead: 'Les pixels vides restent vides. Une fois le détourage fait, le même résultat s’affiche sur blanc et sur noir pour repérer les liserés.',
      fit: 'Des détourages à poser sur une autre couleur, une diapositive ou une mise en page.',
      notFit: 'Un fichier sur fond blanc uni pour une boutique. Le JPG ne garde pas la transparence : utilisez [fond blanc](/white-background).',
      faqs: [
        {
          question: 'Pourquoi le fond devient blanc en JPG ?',
          answer: 'Le JPG n’a pas de couche alpha. Si vous choisissez JPG, les zones vides deviennent blanches. Restez en PNG si le fond doit rester transparent.',
        },
        {
          question: 'Comment vérifier les contours ?',
          answer: 'Les aperçus sur blanc et sur noir utilisent le même PNG. Un liseré invisible sur blanc ressort souvent sur noir.',
        },
        {
          question: 'La photo est-elle envoyée ?',
          answer: 'Non. Le détourage et l’export PNG se font dans cet onglet.',
        },
      ],
    },
    logo: {
      id: 'logo',
      path: '/logo',
      preset: 'logo',
      navLabel: 'Logo',
      title: 'Détourer un logo — supprimer le fond en PNG transparent',
      description:
        'Transformez un logo sur photo ou sur couleur unie en PNG transparent, dans le navigateur. Le JPG remplit de blanc les zones vides. Le fichier n’est pas envoyé.',
      h1: 'Passez votre logo en PNG transparent',
      lead: 'Déposez le logotype ou l’icône et exportez en PNG. En JPG, le rectangle blanc revient, car le JPG ne gère pas la transparence.',
      fit: 'Logos et icônes posés sur une photo simple ou une couleur unie à supprimer.',
      notFit: 'Les logos dont la forme colorée fait partie du dessin, comme un disque à conserver. Repeignez cette zone au pinceau de masque.',
      faqs: [
        {
          question: 'Les lettres fines restent-elles nettes ?',
          answer: 'Le mode Qualité fait un second passage rapproché et aide pour les petites marques. Les traits très fins peuvent encore s’effriter : vérifiez l’aperçu sur noir avant de livrer.',
        },
        {
          question: 'Puis-je télécharger le logo en JPG ?',
          answer: 'Oui, mais la zone vide devient blanche. Pour un logo qui doit aller sur n’importe quelle couleur, téléchargez en PNG.',
        },
        {
          question: 'Le fichier est-il envoyé ?',
          answer: 'Non. Le logo est ouvert et traité sur votre appareil.',
        },
      ],
    },
    'passport-photo': {
      id: 'passport-photo',
      path: '/passport-photo',
      preset: 'passport',
      navLabel: 'Fond de portrait',
      title: 'Mettre un portrait sur fond blanc en privé — pas une photo d’identité officielle',
      description:
        'Remplacez le fond d’un portrait par du blanc sur votre propre appareil. Ce n’est pas un service de photo d’identité, de passeport ou de visa, et aucune norme officielle n’est vérifiée.',
      h1: 'Changer le fond d’un portrait sans envoyer votre visage',
      lead: 'Le téléchargement est un JPG carré sur fond blanc. Pratique quand l’image doit rester sur cet appareil. Ce n’est pas une photo d’identité, de passeport ou de visa.',
      fit: 'Un aperçu privé de votre visage sur fond clair, par exemple pour un CV ou une photo de profil.',
      notFit: 'Une photo d’identité officielle. Taille, position de la tête, expression et teinte du fond sont réglementées, et cette page ne vérifie rien de tout cela.',
      caution:
        'CleanBG supprime seulement l’arrière-plan, sur votre appareil. Il ne produit pas de photo officielle pour passeport, carte d’identité ou visa et ne garantit le respect d’aucune norme administrative.',
      faqs: [
        {
          question: 'Est-ce une photo d’identité officielle ?',
          answer: 'Non. L’administration fixe les dimensions, la hauteur de la tête, l’expression et le fond. Cette page ne mesure rien de tout cela : suivez les consignes de l’organisme qui demande la photo.',
        },
        {
          question: 'Le portrait quitte-t-il mon appareil ?',
          answer: 'Non. Aucun envoi : le modèle tourne dans le navigateur et le JPG est téléchargé directement.',
        },
        {
          question: 'À quoi ressemble l’export par défaut ?',
          answer: 'Un JPG carré sur fond #FFFFFF. Désactivez le format carré ou choisissez une autre couleur si vous avez besoin d’autre chose.',
        },
      ],
    },
    'iphone-heic': {
      id: 'iphone-heic',
      path: '/iphone-heic',
      preset: 'heic',
      navLabel: 'HEIC d’iPhone',
      title: 'Supprimer l’arrière-plan d’une photo HEIC d’iPhone',
      description:
        'Déposez un fichier HEIC d’iPhone et supprimez l’arrière-plan dans le navigateur. Safari lit le HEIC nativement, les autres navigateurs le convertissent localement. La photo n’est pas envoyée.',
      h1: 'Supprimer le fond d’une photo HEIC',
      lead: 'Inutile de convertir la pellicule en JPG. Déposez le fichier HEIC : le résultat est par défaut un PNG transparent.',
      fit: 'Les photos encore en .HEIC ou .HEIF, telles qu’elles sortent de l’iPhone.',
      notFit: 'Un fichier déjà exporté en JPG ou PNG. La [page d’accueil](/) le traite de la même façon, sans décodeur HEIC.',
      faqs: [
        {
          question: 'Faut-il convertir le HEIC en JPG avant ?',
          answer: 'Non. Safari l’ouvre directement. Chrome, Edge et Firefox chargent une copie locale de libheif uniquement pour ce fichier, sans quitter cet onglet.',
        },
        {
          question: 'La photo est-elle envoyée pour la conversion ?',
          answer: 'Non. Conversion et détourage se font sur l’appareil. La mention de licence de libheif figure sur la page des licences.',
        },
        {
          question: 'Qu’est-ce que je télécharge ?',
          answer: 'Un PNG transparent à la résolution de la photo, sauf si vous changez le fond ou le format. Le HEIC n’est que le fichier d’entrée.',
        },
      ],
    },
    'for-product-photographers': {
      id: 'for-product-photographers',
      path: '/for-product-photographers',
      preset: 'transparent',
      navLabel: 'Photographes produit',
      title: 'Détourer des photos produit — gratuit pour les photographes',
      description:
        'Détourez vos photos produit dans le navigateur : packshots, visuels catalogue et sélections clients. Gratuit, rapide, sans inscription.',
      h1: 'Détourage de photos produit pour photographes',
      lead: 'Déposez la sélection de la séance. Les packshots passent à la suite dans cet onglet et ressortent en PNG transparents, en pleine résolution. Besoin d’un blanc catalogue ? Passez le fond en Blanc avant l’export. Rien n’est envoyé.',
      fit: 'Packshots et visuels catalogue de bouteilles, boîtes, chaussures, sacs et produits high-tech sur fond cyclo ou table. Un premier passage rapide avant la retouche ou la livraison.',
      notFit: 'Un guide pas à pas de prise de vue et de retouche (voir [détourer des photos produit](/blog/remove-background-from-product-photos), en anglais). Pour un JPG blanc, utilisez [fond blanc](/white-background).',
      faqs: [
        {
          question: 'Les JPG en tethering et les originaux HEIC passent-ils ?',
          answer: 'Oui : JPG, PNG, WebP ou HEIC issus du tethering ou du téléphone. Le HEIC est converti localement. Au-delà de 32 mégapixels, exportez une version plus petite ; les RAW doivent être convertis dans votre logiciel.',
        },
        {
          question: 'Comment garder propres cheveux, verre et métal ?',
          answer: 'Passez en mode Qualité, vérifiez les aperçus sur blanc et sur noir, puis retouchez au pinceau de masque. Le chrome, le verre transparent et la fumée demandent encore une retouche manuelle.',
        },
        {
          question: 'Les images de mes clients sont-elles envoyées ?',
          answer: 'Non. Le modèle tourne dans le navigateur et les fichiers restent sur votre ordinateur. Ni compte, ni crédits, ni filigrane.',
        },
      ],
    },
    'for-amazon-sellers': {
      id: 'for-amazon-sellers',
      path: '/for-amazon-sellers',
      preset: 'white',
      navLabel: 'Vendeurs Amazon',
      title: 'Fond blanc pour photos produit Amazon et Cdiscount — gratuit',
      description:
        'Supprimez l’arrière-plan de vos photos produit et passez-les sur fond blanc pur pour Amazon, Cdiscount ou votre boutique. Gratuit et sans envoi. Aucun lien avec ces plateformes.',
      h1: 'Photos produit sur fond blanc pour Amazon et les marketplaces',
      lead: 'Déposez vos photos produit. Le téléchargement est par défaut un JPG carré sur fond blanc pur (#FFFFFF) pour l’image principale. Passez en Transparent pour un PNG à intégrer dans vos visuels. Les photos restent sur votre appareil.',
      fit: 'Images principales sur fond blanc pour Amazon et détourages transparents pour les images secondaires. Fonctionne aussi pour Cdiscount, Etsy et toute boutique en ligne.',
      notFit: 'Vérifier la conformité. Consultez les [exigences d’image d’Amazon](https://sellercentral.amazon.com/help/hub/reference/external/G1881) et les règles de votre marketplace. Pour un détourage transparent, utilisez [PNG transparent](/transparent-png).',
      caution:
        'CleanBG n’est ni affilié, ni approuvé, ni sponsorisé par Amazon ou Cdiscount. Il supprime l’arrière-plan et remplit de blanc sur votre appareil ; il ne vérifie pas les règles d’image des plateformes et ne garantit pas la validation de vos annonces.',
      faqs: [
        {
          question: 'L’image principale Amazon doit-elle être sur fond blanc ?',
          answer: 'Les règles d’image d’Amazon demandent un fond blanc pur pour l’image principale. Ici, l’export est rempli en #FFFFFF et mis au format carré par défaut. Taille minimale et part occupée par le produit se vérifient dans Seller Central.',
        },
        {
          question: 'Les ombres sont-elles conservées ?',
          answer: 'Le détourage enlève ombres portées et reflets avec le fond. L’option Ombre ajoute une ombre douce ; vérifiez qu’elle reste conforme aux règles de votre plateforme.',
        },
        {
          question: 'Puis-je traiter tout mon catalogue ?',
          answer: 'Oui. Déposez de nombreuses photos à la fois et téléchargez le tout en ZIP. Ni crédits, ni coût à l’image.',
        },
      ],
    },
    'for-clothing-sellers': {
      id: 'for-clothing-sellers',
      path: '/for-clothing-sellers',
      preset: 'transparent',
      navLabel: 'Vendeurs de vêtements',
      title: 'Détourer des photos de vêtements — pour Vinted et votre boutique, gratuit',
      description:
        'Enlevez le fond de vos photos de vêtements en ligne : à plat, sur cintre ou pour Vinted. Gratuit et sans envoyer les images.',
      h1: 'Enlever le fond de vos photos de vêtements',
      lead: 'Déposez vos photos à plat, sur cintre ou de seconde main. Le téléchargement est par défaut un PNG transparent pour votre modèle d’annonce. Choisissez Gris clair pour un rendu studio. Gratuit, et les photos ne quittent pas votre appareil.',
      fit: 'T-shirts et chemises à plat, robes sur cintre, détails de denim et photos prises chez soi pour Vinted, Leboncoin ou une boutique en ligne.',
      notFit: 'Essayage virtuel ou habiller un mannequin généré : CleanBG supprime seulement le fond. Pour un JPG blanc, utilisez [fond blanc](/white-background).',
      faqs: [
        {
          question: 'Et le tulle, la maille fine et les franges ?',
          answer: 'Passez en mode Qualité et regardez l’aperçu sur noir, où les fils fins ressortent. Repeignez au pinceau un col, une bretelle ou une frange coupés. Un tulle très transparent peut laisser voir un peu de l’ancien fond.',
        },
        {
          question: 'Les plis gênent-ils le détourage ?',
          answer: 'Les plis du vêtement restent : l’outil ne repasse pas. Les plis et ombres du support comptent davantage. Une surface lisse, de couleur contrastée, donne les contours les plus nets.',
        },
        {
          question: 'C’est gratuit ?',
          answer: 'Oui. Sans inscription, sans crédits, sans filigrane. L’IA tourne sur votre appareil, les photos ne sont donc pas envoyées.',
        },
      ],
    },
  },
};
