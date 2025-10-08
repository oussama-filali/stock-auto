# Contributing to Stock Auto

## 🚀 Comment contribuer

### Standards de développement
- **Code** : JavaScript/React moderne (ES6+)
- **Style** : TailwindCSS uniquement
- **Format** : Prettier avec ESLint
- **Commits** : Conventional Commits

### Structure des commits
```
feat: ajoute le scanner QR automatique
fix: corrige l'affichage des stocks critiques  
docs: met à jour le README
style: améliore le responsive design
refactor: optimise le composant Navbar
test: ajoute les tests du scanner
```

### Workflow Git
1. Fork le projet
2. Crée une branche : `git checkout -b feature/ma-fonctionnalite`
3. Développe et teste
4. Commit : `git commit -m "feat: description claire"`
5. Push : `git push origin feature/ma-fonctionnalite`
6. Créer une Pull Request

### Standards du code
- Composants fonctionnels avec hooks
- Props typées (PropTypes recommandés)
- Noms en anglais, commentaires en français
- Responsive design mobile-first
- Accessibilité (ARIA labels)

### Tests recommandés
- Tests unitaires des composants
- Tests d'intégration des flux
- Tests E2E pour les fonctionnalités critiques

### Architecture
```
src/
├── components/     # Composants réutilisables
├── pages/          # Pages de l'app
├── services/       # APIs et services externes
├── utils/          # Fonctions utilitaires
├── hooks/          # Custom hooks React
└── constants/      # Constantes de l'app
```