# 📦 Stock Auto - Système de Gestion d'Inventaire Restaurant

## 🎯 Objectif
Application web moderne pour automatiser la gestion des stocks en restauration. Conçue pour remplacer les inventaires papier par un système digital efficace avec scan QR code et suivi temps réel.

## ✨ Fonctionnalités

### 🔄 Version Actuelle (v1.0)
- **Interface responsive** avec TailwindCSS
- **Gestion d'inventaire** en temps réel
- **Scanner QR Code** pour identification rapide des produits
- **Catégorisation intelligente** (Frais, Surgelé, Légumes, Boissons, Épicerie)
- **Alertes de stock** automatiques (critique/faible/OK)
- **Respect des normes HACCP** (températures, dates de péremption)
- **Base de données locale** pour prototype

### 🚀 Fonctionnalités Prévues (v2.0)
- **Backend API** avec authentification
- **Base de données cloud** (Supabase/PostgreSQL)
- **Génération de PDF** pour bons de commande
- **Tableau de bord analytique**
- **Multi-utilisateurs et rôles**
- **Synchronisation multi-appareils**

## 🛠️ Stack Technique

### Frontend
- **React 19** - Framework UI moderne
- **Vite** - Build tool ultra-rapide
- **TailwindCSS** - Framework CSS utility-first
- **html5-qrcode** - Scanner QR Code (compatible React 19)

### Backend (Planifié)
- **Node.js/Express** ou **Supabase**
- **PostgreSQL** - Base de données relationnelle
- **JWT** - Authentification sécurisée

### Outils de développement
- **ESLint** - Linter JavaScript/React
- **PostCSS** - Traitement CSS
- **Git** - Contrôle de version

## 🚀 Installation et Configuration

### Prérequis
- Node.js 18+ 
- npm ou yarn
- Navigateur moderne (Chrome, Firefox, Safari)

### Installation
```bash
# Cloner le projet
git clone https://github.com/[username]/stock-auto.git
cd stock-auto

# Installer les dépendances
npm install

# Démarrer le serveur de développement
npm run dev
```

### Configuration
1. Le serveur démarre sur `http://localhost:5173`
2. Les données de test sont automatiquement chargées
3. La caméra est requise pour le scanner QR

## 📁 Structure du Projet

```
src/
├── components/          # Composants réutilisables
│   ├── Navbar.jsx      # Navigation principale
│   └── QRScanner.jsx   # Scanner QR Code
│
├── pages/              # Pages de l'application
│   ├── Home.jsx        # Page d'accueil
│   ├── ScannerPage.jsx # Interface de scan
│   └── InventoryPage.jsx # Gestion d'inventaire
│
├── services/           # Services externes (API, DB)
│   └── supabaseClient.js # Configuration Supabase (future)
│
├── utils/              # Utilitaires et helpers
│   └── generatePDF.js  # Génération de PDF (futur)
│
├── App.jsx            # Composant racine
├── main.jsx           # Point d'entrée
└── index.css          # Styles globaux Tailwind
```

## 🎮 Utilisation

### Navigation
- **Accueil** : Vue d'ensemble et instructions
- **Scanner** : Interface de scan QR pour mise à jour stock
- **Inventaire** : Tableau de bord complet des produits
- **Commandes** : Génération de bons (en développement)

### Scanner QR Code
1. Cliquer sur "Scanner" dans la navigation
2. Autoriser l'accès à la caméra
3. Pointer vers un QR code produit
4. Le produit s'affiche automatiquement
5. Ajuster le stock avec les boutons +/-

### Gestion d'Inventaire
- **Filtrage** par catégorie et recherche
- **Alertes visuelles** pour stocks critiques
- **Modification directe** des quantités
- **Informations complètes** (dates, fournisseurs, prix)

## 🔧 Scripts de Développement

```bash
npm run dev          # Serveur de développement
npm run build        # Build de production
npm run lint         # Vérification du code
npm run preview      # Preview du build
```

## 📊 Données de Test

L'application inclut des produits de démonstration typiques d'un restaurant :
- Entrecôte de bœuf (Frais)
- Frites surgelées (Surgelé) 
- Salade iceberg (Légumes)
- Coca-Cola (Boissons)

Chaque produit contient :
- ID unique, nom, catégorie
- Stock actuel et seuils d'alerte
- Températures de conservation
- Dates de péremption
- Informations fournisseur et prix

## 🤝 Contribution

### Standards de développement
- Code en anglais, commentaires en français
- Composants fonctionnels avec hooks React
- TailwindCSS pour tous les styles
- Commits conventionnels (feat:, fix:, docs:, etc.)

### Workflow Git
```bash
git checkout -b feature/nouvelle-fonctionnalite
# Développement...
git add .
git commit -m "feat: ajout scanner automatique"
git push origin feature/nouvelle-fonctionnalite
# Créer une Pull Request
```

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 📞 Contact et Support

Pour questions techniques ou suggestions d'amélioration, ouvrir une issue sur GitHub.

---
**Stock Auto** - Modernisons la gestion des stocks en restauration 🚀
