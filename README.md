# Application QCM (Questionnaire à Choix Multiples)

Une application web de quiz interactive construite avec React (frontend) et Node.js/Express (backend).

## 📋 Description

Cette application propose un QCM de 3 questions avec différents types de réponses :
- **Question 1** : QCM à choix multiples (HTML)
- **Question 2** : Question à réponse libre (JavaScript)
- **Question 3** : QCM avec échelle de notation (évaluation)

Le score est sauvegardé et cumulé tout au long du questionnaire.

## 🏗️ Architecture

Le projet est divisé en deux parties :

- **Backend** (`/back`) : API REST avec Node.js et Express
- **Frontend** (`/front`) : Interface utilisateur avec React et Vite

## 📦 Prérequis

- Node.js (version 18 ou supérieure)
- npm ou yarn

## 🚀 Installation et Démarrage

### 1. Installation des dépendances

#### Backend
```bash
cd back
npm install
```

#### Frontend
```bash
cd front
npm install
```

### 2. Démarrage des serveurs

#### Backend
```bash
cd back
npm run dev
```
Le serveur backend démarre sur `http://localhost:3000`

#### Frontend
```bash
cd front
npm run dev
```
Le serveur frontend démarre sur `http://localhost:5173` (ou un autre port si celui-ci est occupé)

### 3. Accès à l'application

Ouvrez votre navigateur à l'adresse : `http://localhost:5173`

## 📁 Structure du Projet

```
qcm/
├── back/                    # Backend Node.js/Express
│   ├── index.js            # Point d'entrée du serveur
│   ├── routes/
│   │   ├── QCMStartRoute.js # Route pour démarrer le QCM
│   │   └── QCMVerify.js     # Route pour vérifier les réponses
│   └── package.json
│
└── front/                   # Frontend React/Vite
    ├── src/
    │   ├── App.jsx         # Composant principal avec routing
    │   ├── components/
    │   │   ├── QCM.jsx     # Composant Question 1
    │   │   ├── QCM2.jsx    # Composant Question 2
    │   │   ├── QCM3.jsx    # Composant Question 3
    │   │   └── Page404.jsx # Page d'erreur 404
    │   └── main.jsx        # Point d'entrée React
    └── package.json
```

## 🔌 API Backend

### Endpoints

#### `GET /api/qcm/start`
Démarre le QCM
- **Réponse** : `{ message: 'QCM commencé' }`

#### `GET /api/qcm/verify/:id?reponse=<réponse>`
Vérifie la réponse à une question
- **Paramètres URL** :
  - `id` : Numéro de la question (1, 2 ou 3)
  - `reponse` : La réponse fournie par l'utilisateur (query parameter)

- **Réponses possibles** :
  - `{ message: 'Bonne réponse', score: 1 }`
  - `{ message: 'Mauvaise réponse', score: 0 }`
  - `{ message: 'ID de question invalide', score: 0 }` (erreur 400)

### Les réponses correctes

1. **Question 1** : `b` (attribut `target`)
2. **Question 2** : `onclick` ou `click` (insensible à la casse)
3. **Question 3** : `10`

## 🎯 Fonctionnalités Frontend

### Routing
- `/` : Redirige vers `/question/1`
- `/question/1` : Première question (QCM HTML)
- `/question/2` : Deuxième question (réponse libre JS)
- `/question/3` : Troisième question (évaluation)
- `/404` : Page d'erreur personnalisée
- `*` : Toutes les autres routes redirigent vers la page 404

### Gestion du score
- Le score est sauvegardé dans le `localStorage` du navigateur
- Chaque bonne réponse ajoute 1 point
- Le score total est affiché à partir de la question 2
- Score maximum : 3/3

### Interactions
- Les réponses peuvent être vérifiées une seule fois par question
- Un bouton "Question suivante" apparaît après la vérification
- Les champs de réponse sont désactivés après vérification

## 🛠️ Technologies Utilisées

### Backend
- **Express** : Framework web pour Node.js
- **CORS** : Gestion des requêtes cross-origin
- **Nodemon** : Redémarrage automatique en développement

### Frontend
- **React** : Bibliothèque UI
- **React Router DOM** : Gestion du routing
- **Vite** : Build tool et serveur de développement
- **ESLint** : Linter pour la qualité du code

## 🔧 Configuration

### Variables d'environnement

#### Backend
- `FRONTEND_URL` : URL du frontend pour les redirections (par défaut : `http://localhost:5173`)

### Ports par défaut
- **Backend** : `3000`
- **Frontend** : `5173`

## 📝 Notes

- Les deux serveurs (backend et frontend) doivent être démarrés simultanément pour que l'application fonctionne correctement
- Le score est conservé dans le `localStorage`, il persiste même après fermeture du navigateur (jusqu'à suppression manuelle)
- En mode production, pensez à configurer les CORS et les URLs selon votre environnement de déploiement

## 🐛 Gestion des erreurs

- Routes non trouvées côté backend : redirection vers la page 404 du frontend
- Requêtes API échouées : message d'erreur affiché à l'utilisateur
- Questions non trouvées : réponse JSON avec erreur 400

## 📄 Licence

ISC

