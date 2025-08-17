# 🏢 Portail de Gestion des Réclamations Clients - Tunisie Telecom

Un système CRM moderne et complet pour la gestion des réclamations clients de Tunisie Telecom, développé avec React.js, Node.js, et MongoDB.

## 🎯 Fonctionnalités Principales

### 👥 Espace Client
- **Inscription/Connexion** : Interface moderne avec validation complète
- **Soumission de Réclamations** : Formulaire intuitif avec upload de fichiers
- **Suivi en Temps Réel** : Visualisation de l'état des réclamations
- **Historique Complet** : Consultation de toutes les réclamations
- **Profil Utilisateur** : Gestion des informations personnelles

### 👨‍💼 Espace Administrateur
- **Tableau de Bord** : Statistiques complètes et vue d'ensemble
- **Gestion des Tickets** : Interface complète pour les administrateurs
- **Gestion des Utilisateurs** : Création et gestion des comptes
- **Statistiques Détaillées** : Rapports et analyses

### 🔔 Notifications
- **Email Automatique** : Notifications à chaque changement d'état
- **SMS** : Alertes par SMS (via Twilio)
- **Notifications en Temps Réel** : Interface utilisateur réactive

### 🌐 Support Multilingue
- **Français** : Interface principale
- **Arabe** : Support complet (prêt pour l'implémentation)

## 🛠️ Technologies Utilisées

### Frontend
- **React.js 19** : Interface utilisateur moderne
- **Vite** : Build tool rapide
- **React Router DOM** : Navigation
- **Axios** : Communication API
- **Framer Motion** : Animations fluides
- **Lucide React** : Icônes modernes
- **React Hot Toast** : Notifications
- **Moment.js** : Gestion des dates

### Backend
- **Node.js** : Runtime JavaScript
- **Express.js** : Framework web
- **MongoDB** : Base de données NoSQL
- **Mongoose** : ODM pour MongoDB
- **JWT** : Authentification sécurisée
- **Bcryptjs** : Hachage des mots de passe
- **Multer** : Upload de fichiers
- **Nodemailer** : Envoi d'emails
- **Twilio** : Envoi de SMS
- **Helmet** : Sécurité
- **CORS** : Cross-origin requests
- **Express Rate Limit** : Protection contre les attaques

## 📁 Structure du Projet

```
Telecom/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # Composants réutilisables
│   │   ├── contexts/       # Contextes React
│   │   ├── pages/          # Pages de l'application
│   │   └── ...
│   └── ...
├── server/                 # Backend Node.js
│   ├── models/            # Modèles Mongoose
│   ├── routes/            # Routes API
│   ├── middleware/        # Middlewares
│   └── ...
└── ...
```

## 🚀 Installation et Configuration

### Prérequis
- Node.js (v18+)
- MongoDB
- Git

### Installation

1. **Cloner le projet**
```bash
git clone <repository-url>
cd Telecom
```

2. **Installer les dépendances Frontend**
```bash
cd client
npm install
```

3. **Installer les dépendances Backend**
```bash
cd ../server
npm install
```

4. **Configuration de l'environnement**
```bash
# Créer le fichier .env dans server/
cp .env.example .env
# Éditer les variables d'environnement
```

5. **Démarrer MongoDB**
```bash
# Assurez-vous que MongoDB est en cours d'exécution
mongod
```

6. **Démarrer le serveur de développement**
```bash
# Terminal 1 - Backend
cd server
npm run dev

# Terminal 2 - Frontend
cd client
npm run dev
```

## 🔧 Configuration

### Variables d'Environnement (.env)

```env
# Serveur
PORT=5000
NODE_ENV=development

# Base de données
MONGODB_URI=mongodb://localhost:27017/telecom_crm

# JWT
JWT_SECRET=votre_jwt_secret_tres_securise

# Email (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=votre_email@gmail.com
EMAIL_PASS=votre_mot_de_passe_app

# SMS (Twilio)
TWILIO_ACCOUNT_SID=votre_twilio_account_sid
TWILIO_AUTH_TOKEN=votre_twilio_auth_token
TWILIO_PHONE_NUMBER=votre_numero_twilio

# Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880

# Notifications
NOTIFICATION_EMAIL=true
NOTIFICATION_SMS=true
```

## 📊 Fonctionnalités Détaillées

### Authentification et Autorisation
- **JWT** : Tokens sécurisés
- **Rôles** : Client, Technicien, Administrateur
- **Permissions** : Accès basé sur les rôles
- **Sessions** : Gestion des sessions utilisateur

### Gestion des Réclamations
- **Création** : Formulaire complet avec validation
- **Catégories** : Technique, Facturation, Service, etc.
- **Priorités** : Faible, Moyenne, Élevée, Urgente
- **Statuts** : En attente, En cours, Résolu, Fermé
- **Attribution** : Assignation aux techniciens
- **Historique** : Suivi complet des modifications

### Interface Utilisateur
- **Design Responsive** : Mobile-first
- **Thème Moderne** : Interface intuitive
- **Animations** : Transitions fluides
- **Accessibilité** : Standards WCAG
- **Performance** : Optimisations React

### Sécurité
- **Validation** : Côté client et serveur
- **Sanitisation** : Protection contre les injections
- **Rate Limiting** : Protection contre les attaques
- **CORS** : Configuration sécurisée
- **Helmet** : Headers de sécurité

## 🎨 Design System

### Couleurs
- **Primaire** : #2563eb (Bleu Tunisie Telecom)
- **Secondaire** : #64748b (Gris)
- **Succès** : #10b981 (Vert)
- **Danger** : #ef4444 (Rouge)
- **Warning** : #f59e0b (Orange)

### Typographie
- **Famille** : Inter, système
- **Tailles** : xs, sm, base, lg, xl, 2xl, 3xl, 4xl
- **Poids** : 400, 500, 600, 700

### Composants
- **Boutons** : Primary, Secondary, Success, Danger
- **Cartes** : Header, Body, Footer
- **Formulaires** : Input, Select, Textarea
- **Badges** : Status, Priority, Role
- **Modales** : Overlay, Header, Body, Footer

## 📱 Pages Principales

### Client
- **Accueil** : Landing page avec présentation
- **Connexion** : Authentification sécurisée
- **Inscription** : Création de compte
- **Tableau de Bord** : Vue d'ensemble personnelle
- **Mes Réclamations** : Liste et gestion
- **Nouvelle Réclamation** : Création avec upload
- **Profil** : Gestion des informations

### Administrateur
- **Dashboard Admin** : Statistiques globales
- **Gestion Tickets** : Interface complète
- **Gestion Utilisateurs** : CRUD utilisateurs
- **Statistiques** : Rapports détaillés

## 🔌 API Endpoints

### Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `GET /api/auth/me` - Profil utilisateur
- `PUT /api/auth/profile` - Mise à jour profil

### Réclamations
- `GET /api/tickets` - Liste des réclamations
- `POST /api/tickets` - Créer une réclamation
- `GET /api/tickets/:id` - Détails d'une réclamation
- `PUT /api/tickets/:id` - Mettre à jour
- `POST /api/tickets/:id/comments` - Ajouter un commentaire

### Administration
- `GET /api/admin/dashboard` - Statistiques admin
- `GET /api/admin/tickets` - Toutes les réclamations
- `GET /api/admin/users` - Gestion utilisateurs
- `POST /api/admin/users/technician` - Créer technicien

## 🧪 Tests

```bash
# Tests Backend
cd server
npm test

# Tests Frontend
cd client
npm test
```

## 🚀 Déploiement

### Production
```bash
# Build Frontend
cd client
npm run build

# Build Backend
cd server
npm run build

# Démarrage Production
npm start
```

### Docker (Optionnel)
```bash
# Build Image
docker build -t telecom-crm .

# Run Container
docker run -p 3000:3000 -p 5000:5000 telecom-crm
```

## 📈 Performance

### Optimisations Frontend
- **Code Splitting** : Chargement à la demande
- **Lazy Loading** : Composants et images
- **Memoization** : React.memo et useMemo
- **Bundle Analysis** : Analyse des performances

### Optimisations Backend
- **Indexation MongoDB** : Requêtes optimisées
- **Caching** : Redis (optionnel)
- **Compression** : Gzip
- **Rate Limiting** : Protection API

## 🔒 Sécurité

### Mesures Implémentées
- **JWT** : Tokens sécurisés avec expiration
- **Bcrypt** : Hachage des mots de passe
- **Validation** : Sanitisation des entrées
- **CORS** : Configuration restrictive
- **Helmet** : Headers de sécurité
- **Rate Limiting** : Protection contre les attaques

## 🤝 Contribution

1. Fork le projet
2. Créer une branche feature (`git checkout -b feature/AmazingFeature`)
3. Commit les changements (`git commit -m 'Add AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📄 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Équipe

- **Développeur Full-Stack** : [Votre Nom]
- **Designer UI/UX** : [Nom Designer]
- **Chef de Projet** : [Nom Chef de Projet]

## 📞 Support

Pour toute question ou support :
- **Email** : support@tunisietelecom.tn
- **Téléphone** : +216 XX XXX XXX
- **Documentation** : [Lien vers la documentation]

---

**Tunisie Telecom** - Connecter les Tunisiens au monde numérique 🌍 # Tunisie-Telecom
# Tunisie-Telecom
