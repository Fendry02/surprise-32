# Une Petite Surprise pour mes Trente-Deux Ans 💍

Un site web interactif et romantique créé avec Next.js, Tailwind CSS et DaisyUI pour célébrer un anniversaire spécial.

## 🎯 Fonctionnalités

- **Page d'introduction animée** : Accueil chaleureux avec animation
- **Système de quiz interactif** : Questions sur votre histoire avec différents types :
  - Questions à choix multiples
  - Questions avec photos à deviner
- **Page finale** : Révélation de la surprise avec une belle animation
- **Design responsive** : Fonctionne parfaitement sur mobile, tablette et desktop
- **Animations fluides** : Transitions et effets visuels soignés

## 🚀 Démarrage

### Installation

```bash
npm install
```

### Développement

```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur.

### Build pour production

```bash
npm run build
npm start
```

## 📝 Personnalisation

### Modifier les questions

Les questions sont définies dans les fichiers suivants :
- `app/quiz/1/page.tsx` - Question 1
- `app/quiz/2/page.tsx` - Question 2 (avec photo)
- `app/quiz/3/page.tsx` - Question 3
- `app/quiz/4/page.tsx` - Question 4 (avec photo)
- `app/quiz/5/page.tsx` - Question 5

### Ajouter des photos

1. Placez vos photos dans le dossier `public/`
2. Modifiez les URLs dans les composants `QuestionPhoto` (ex: `/quiz/2/page.tsx`)

### Personnaliser le thème

Le thème DaisyUI est configuré dans `tailwind.config.ts`. Vous pouvez modifier les couleurs dans la section `daisyui.themes`.

## 🌐 Déploiement sur Vercel

1. Connectez votre repository GitHub à Vercel
2. Configurez le domaine : `unepetitesurprisepourmestrentedeuxans.fr`
3. Vercel détectera automatiquement Next.js et déploiera le site

### Configuration du domaine

Dans les paramètres de votre projet Vercel :
- Ajoutez le domaine `unepetitesurprisepourmestrentedeuxans.fr`
- Suivez les instructions pour configurer les DNS

## 💡 Idées supplémentaires

Voici quelques idées pour enrichir le site :

1. **Questions chronologiques** : Organiser les questions par ordre chronologique de votre relation
2. **Question vidéo** : Ajouter une vidéo personnalisée avec une question
3. **Question audio** : Faire deviner une chanson ou un son
4. **Question mémoire** : "Quel était le premier cadeau que je t'ai offert ?"
5. **Question préférences** : "Quel est mon dessert préféré ?"
6. **Question date** : "Quelle est la date de notre premier rendez-vous ?"
7. **Question lieu** : "Où avons-nous eu notre premier baiser ?"
8. **Compteur de bonnes réponses** : Afficher le score à la fin
9. **Carte interactive** : Afficher une carte avec les lieux de vos souvenirs
10. **Galerie photo** : Créer une galerie avec toutes vos photos ensemble

## 🎨 Technologies utilisées

- **Next.js 16** : Framework React
- **Tailwind CSS 3** : Framework CSS utility-first
- **DaisyUI** : Composants UI basés sur Tailwind
- **TypeScript** : Typage statique
- **React 19** : Bibliothèque UI

## 📱 Responsive

Le site est entièrement responsive et s'adapte à tous les écrans :
- Mobile (< 640px)
- Tablette (640px - 1024px)
- Desktop (> 1024px)

## 💝 Bonne chance pour ta surprise !

N'hésite pas à personnaliser les questions et les photos pour rendre cette surprise unique et mémorable.
