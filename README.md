# 🎮 GameZone - Plateforme de Mini-Jeux en Ligne

[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.4.2-646CFF?logo=vite)](https://vitejs.dev/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.2.5-6DB33F?logo=springboot)](https://spring.io/projects/spring-boot)
[![License](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> Une plateforme moderne de mini-jeux HTML5 avec système de gamification, abonnements premium, et tableau de classement mondial.

![GameZone Banner](src/assets/images/Logo.png)

---

## 📋 Table des matières

- [Aperçu du projet](#-aperçu-du-projet)
- [Fonctionnalités](#-fonctionnalités)
- [Stack technique](#-stack-technique)
- [Architecture](#-architecture)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Utilisation](#-utilisation)
- [API Documentation](#-api-documentation)
- [Structure du projet](#-structure-du-projet)
- [Conventions de code](#-conventions-de-code)
- [Roadmap](#-roadmap)
- [Contributions](#-contributions)
- [Licence](#-licence)

---

## 🎯 Aperçu du projet

**GameZone** est une application web full-stack permettant aux utilisateurs de jouer à des mini-jeux HTML5, de gagner des points, et de concourir sur des leaderboards mondiaux. Le projet intègre un système de monétisation par abonnement avec des fonctionnalités premium.

### 🎥 Démo
*[Insérer lien vers démo vidéo/screenshots]*

### 🏆 Contexte académique
Projet de Fin d'Année (PFA) - 4ème année Ingénierie Informatique  
**EMSI Rabat** | 2024-2025

**Équipe :**
- **Bilal** : Développeur Back-End (Spring Boot, MySQL, Architecture)
- **Haitam Khouna** : Développeur Front-End (React.js, TailwindCSS, UI/UX)

---

## ✨ Fonctionnalités

### 👤 Authentification & Profil
- ✅ Inscription/Connexion sécurisée (JWT)
- ✅ Gestion de profil (pseudo, email, avatar)
- ✅ Upload d'avatar (fichier ou caméra)
- ✅ Changement de mot de passe
- ✅ Système de rôles (USER, PREMIUM, ADMIN)

### 🎮 Catalogue de jeux
- ✅ Navigation par catégories (Action, Puzzle, Sport, etc.)
- ✅ Filtres avancés (difficulté, gratuit/premium)
- ✅ Recherche textuelle en temps réel
- ✅ Miniatures personnalisées (SVG/images)
- ✅ Système de tags et métadonnées

### 🏅 Gamification
- ✅ Système de points et multiplicateurs
- ✅ Niveaux de progression (1-50+)
- ✅ Badges déblocables (15+ types)
- ✅ Notifications en temps réel
- ✅ Historique de scores illimité

### 📊 Leaderboards
- ✅ Classement mondial par jeu
- ✅ Top 3 avec podium visuel
- ✅ Filtres temporels (24h, 7j, 30j, all-time)
- ✅ Scores personnels (best/average)

### 💳 Abonnement Premium
- ✅ Plans mensuel/annuel (-20%)
- ✅ Intégration Stripe (simulée)
- ✅ Gestion des abonnements (annulation, renouvellement)
- ✅ Historique des paiements
- ✅ Accès aux jeux exclusifs

### 🛡️ Administration
- ✅ Dashboard statistiques
- ✅ Gestion des utilisateurs (activation, suspension)
- ✅ CRUD complet des jeux (upload ZIP)
- ✅ Gestion des catégories
- ✅ Supervision des abonnements

### 🎨 Interface utilisateur
- ✅ Mode clair/sombre/système
- ✅ Design responsive (mobile-first)
- ✅ Animations fluides (Tailwind)
- ✅ Composants réutilisables
- ✅ Accessibilité (ARIA labels)

---

## 🛠 Stack technique

### **Front-End**
| Technologie | Version | Utilisation |
|------------|---------|------------|
| React.js | 18.3.1 | Framework UI principal |
| Vite | 5.4.2 | Build tool & dev server |
| React Router | 6.26.2 | Routing client-side |
| Zustand | 5.0.0 | State management |
| Axios | 1.7.7 | Client HTTP |
| TailwindCSS | 3.4.14 | Styling utility-first |
| Lucide React | 0.453.0 | Icônes modernes |

### **Back-End**
| Technologie | Version | Utilisation |
|------------|---------|------------|
| Spring Boot | 3.2.5 | Framework Java |
| Java | 17 | Langage |
| MySQL | 8.0+ | Base de données |
| Spring Security | 6.x | JWT + RBAC |
| Spring Data JPA | 3.x | ORM |
| Lombok | 1.18.30 | Réduction boilerplate |
| ModelMapper | 3.1.1 | DTO mapping |

### **DevOps & Outils**
- **Git/GitHub** : Contrôle de version
- **Postman** : Tests API
- **IntelliJ IDEA** : IDE Back-End
- **VS Code** : IDE Front-End
- **StarUML/PlantUML** : Modélisation UML
- **LaTeX/Beamer** : Documentation académique

---

## 🏗 Architecture

### **Pattern global : Feature-Based Architecture**

```
gamezone/
├── frontend/                   # Application React
│   ├── src/
│   │   ├── app/               # Configuration globale
│   │   │   ├── routes.jsx     # Définition des routes
│   │   │   └── store.js       # Zustand store
│   │   ├── features/          # Modules métier
│   │   │   ├── auth/          # Authentification
│   │   │   ├── game/          # Catalogue & gameplay
│   │   │   ├── profile/       # Profil utilisateur
│   │   │   ├── billing/       # Abonnements
│   │   │   └── admin/         # Administration
│   │   ├── shared/            # Code réutilisable
│   │   │   ├── components/    # UI components
│   │   │   ├── hooks/         # Custom hooks
│   │   │   ├── services/      # API services
│   │   │   └── utils/         # Helpers
│   │   ├── layouts/           # Templates de page
│   │   └── assets/            # Images, SVG, styles
│   └── public/                # Fichiers statiques
│
└── backend/                    # API Spring Boot
    ├── src/main/java/com/gamezone/
    │   ├── auth/              # JWT, Security
    │   ├── game/              # Jeux & catégories
    │   ├── score/             # Scores & leaderboards
    │   ├── billing/           # Abonnements
    │   ├── gamification/      # Points, badges, niveaux
    │   ├── admin/             # Gestion plateforme
    │   └── config/            # Configuration Spring
    └── src/main/resources/
        ├── application.properties
        └── data.sql           # Données initiales
```

### **Diagrammes d'architecture**

#### 🔷 Diagramme de cas d'utilisation (Use Case)
```
┌─────────────────────────────────────────────────────────┐
│                      GameZone System                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  👤 Utilisateur                  🛡️ Administrateur      │
│   │                                │                     │
│   ├─ S'inscrire/Se connecter     ├─ Gérer utilisateurs │
│   ├─ Parcourir catalogue         ├─ Uploader jeux      │
│   ├─ Jouer aux jeux              ├─ Modérer scores     │
│   ├─ Soumettre scores            └─ Voir statistiques  │
│   ├─ Consulter leaderboards                             │
│   ├─ S'abonner Premium                                  │
│   └─ Gérer son profil                                   │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

#### 🔷 Architecture technique (C4 Model - Niveau 2)

```
┌──────────────────────────────────────────────────────────┐
│                     Browser (Client)                      │
│  ┌────────────────────────────────────────────────────┐  │
│  │          React SPA (Port 5173)                     │  │
│  │  • Routing (React Router)                          │  │
│  │  • State (Zustand + localStorage)                  │  │
│  │  • UI (TailwindCSS + Lucide Icons)                 │  │
│  └────────────────┬───────────────────────────────────┘  │
└───────────────────┼──────────────────────────────────────┘
                    │ HTTP/REST (JWT Bearer)
                    ▼
┌──────────────────────────────────────────────────────────┐
│              Spring Boot API (Port 8080)                  │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Controllers (REST Endpoints)                      │  │
│  │   • AuthController  • GameController               │  │
│  │   • ScoreController • BillingController            │  │
│  └────────────────┬───────────────────────────────────┘  │
│  ┌────────────────▼───────────────────────────────────┐  │
│  │  Services (Business Logic)                         │  │
│  │   • JWT Authentication • RBAC Authorization        │  │
│  │   • Gamification Engine • Payment Processing      │  │
│  └────────────────┬───────────────────────────────────┘  │
│  ┌────────────────▼───────────────────────────────────┐  │
│  │  Repositories (Spring Data JPA)                    │  │
│  └────────────────┬───────────────────────────────────┘  │
└───────────────────┼──────────────────────────────────────┘
                    │ JDBC (MySQL Driver)
                    ▼
┌──────────────────────────────────────────────────────────┐
│                MySQL Database (Port 3306)                 │
│  • users, games, scores, subscriptions                   │
│  • categories, badges, notifications                     │
└──────────────────────────────────────────────────────────┘
```

---

## 🚀 Installation

### **Prérequis**

- **Node.js** ≥ 18.x ([Télécharger](https://nodejs.org/))
- **Java** 17+ ([Télécharger](https://www.oracle.com/java/technologies/downloads/))
- **MySQL** 8.0+ ([Télécharger](https://dev.mysql.com/downloads/))
- **Git** ([Télécharger](https://git-scm.com/))

### **1️⃣ Cloner le dépôt**

```bash
git clone https://github.com/votre-username/gamezone.git
cd gamezone
```

### **2️⃣ Configuration de la base de données**

```sql
-- Créer la base de données
CREATE DATABASE gamezone_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- Créer un utilisateur dédié (recommandé)
CREATE USER 'gamezone_user'@'localhost' IDENTIFIED BY 'votre_mot_de_passe';
GRANT ALL PRIVILEGES ON gamezone_db.* TO 'gamezone_user'@'localhost';
FLUSH PRIVILEGES;
```

### **3️⃣ Installation du Back-End**

```bash
cd backend

# Configurer application.properties
cp src/main/resources/application.properties.example src/main/resources/application.properties

# Éditer les paramètres de connexion MySQL
nano src/main/resources/application.properties
```

**Fichier `application.properties` :**
```properties
# Database
spring.datasource.url=jdbc:mysql://localhost:3306/gamezone_db
spring.datasource.username=gamezone_user
spring.datasource.password=votre_mot_de_passe

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

# JWT
jwt.secret=VOTRE_CLE_SECRETE_TRES_LONGUE_ET_SECURISEE
jwt.expiration=86400000

# Upload
spring.servlet.multipart.max-file-size=50MB
spring.servlet.multipart.max-request-size=50MB

# Server
server.port=8080
```

```bash
# Compiler et lancer (Maven)
./mvnw clean install
./mvnw spring-boot:run

# OU avec Gradle
./gradlew clean build
./gradlew bootRun
```

**✅ Le back-end est accessible sur : `http://localhost:8080`**

### **4️⃣ Installation du Front-End**

```bash
cd frontend

# Installer les dépendances
npm install

# Configurer les variables d'environnement
cp .env.example .env

# Éditer le fichier .env
nano .env
```

**Fichier `.env` :**
```env
VITE_API_ORIGIN=http://localhost:8080
VITE_BACKEND_ORIGIN=http://localhost:8080
```

```bash
# Lancer le serveur de développement
npm run dev
```

**✅ Le front-end est accessible sur : `http://localhost:5173`**

---

## ⚙️ Configuration

### **Variables d'environnement Front-End**

| Variable | Description | Valeur par défaut |
|----------|-------------|-------------------|
| `VITE_API_ORIGIN` | URL de l'API Spring Boot | `http://localhost:8080` |
| `VITE_BACKEND_ORIGIN` | Origine du serveur | `http://localhost:8080` |

### **Variables d'environnement Back-End**

| Variable | Description | Valeur recommandée |
|----------|-------------|-------------------|
| `JWT_SECRET` | Clé secrète JWT (256 bits min) | Générer avec `openssl rand -base64 32` |
| `JWT_EXPIRATION` | Durée de validité du token (ms) | `86400000` (24h) |
| `ADMIN_EMAIL` | Email du compte admin initial | `admin@gamezone.com` |
| `ADMIN_PASSWORD` | Mot de passe admin initial | Changez-le immédiatement ! |

---

## 📖 Utilisation

### **Commandes principales**

#### Front-End
```bash
npm run dev          # Serveur de développement (hot reload)
npm run build        # Build de production
npm run preview      # Prévisualisation du build
npm run lint         # Vérification ESLint
```

#### Back-End
```bash
./mvnw spring-boot:run        # Lancer l'application
./mvnw test                   # Lancer les tests
./mvnw clean package          # Créer un JAR exécutable
java -jar target/gamezone.jar # Exécuter le JAR
```

### **Comptes de test**

| Rôle | Email | Mot de passe | Accès |
|------|-------|--------------|-------|
| Admin | `admin@gamezone.com` | `Admin123!` | Tous les droits |
| Premium | `premium@test.com` | `Premium123!` | Jeux premium |
| User | `user@test.com` | `User123!` | Jeux gratuits |

⚠️ **Changez ces mots de passe en production !**

---

## 📡 API Documentation

### **Endpoints principaux**

#### 🔐 Authentification (`/api/auth`)

```http
POST /api/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "pseudo": "PlayerOne",
  "password": "SecurePass123!"
}

Response 201:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "uuid",
  "pseudo": "PlayerOne",
  "role": "USER"
}
```

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "SecurePass123!"
}

Response 200:
{
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "userId": "uuid",
  "pseudo": "PlayerOne",
  "role": "USER"
}
```

#### 🎮 Jeux (`/api/games`)

```http
GET /api/games
Authorization: Bearer {token}

Response 200:
[
  {
    "id": "uuid",
    "title": "Snake Retro",
    "slug": "snake-retro",
    "description": "Le classique revisité",
    "difficulty": "EASY",
    "isPremium": false,
    "multiplier": 1.0,
    "gameUrl": "/games/snake-retro/index.html",
    "thumbnailUrl": "/assets/snake.svg",
    "categoryIds": ["uuid1", "uuid2"],
    "plays30d": 1234,
    "averageScore": 567.89
  }
]
```

```http
GET /api/games/slug/{slug}
Authorization: Bearer {token}

Response 200:
{
  "id": "uuid",
  "title": "Snake Retro",
  ...
}
```

#### 🏆 Scores (`/api/scores`)

```http
POST /api/scores
Authorization: Bearer {token}
Content-Type: application/json

{
  "userId": "uuid",
  "gameId": "uuid",
  "value": 1500,
  "duration": 120
}

Response 201:
{
  "id": "uuid",
  "value": 1500,
  "points": 1500,
  "playedAt": "2025-01-15T14:30:00Z"
}
```

```http
GET /api/scores/leaderboard/{gameId}
Authorization: Bearer {token}

Response 200:
{
  "gameTitle": "Snake Retro",
  "topScores": [
    {
      "id": "uuid",
      "pseudo": "ProGamer",
      "value": 9999,
      "playedAt": "2025-01-15T12:00:00Z"
    }
  ]
}
```

#### 💳 Abonnements (`/api/subscriptions`)

```http
POST /api/subscriptions
Authorization: Bearer {token}
Content-Type: application/json

{
  "userId": "uuid",
  "plan": "MONTHLY",
  "stripeSessionId": "cs_test_abc123"
}

Response 201:
{
  "id": "uuid",
  "plan": "MONTHLY",
  "status": "PENDING",
  "startDate": "2025-01-15",
  "endDate": "2025-02-15"
}
```

### **Codes d'erreur HTTP**

| Code | Signification | Action recommandée |
|------|---------------|-------------------|
| 400 | Bad Request | Vérifier les données envoyées |
| 401 | Unauthorized | Token JWT manquant/invalide |
| 403 | Forbidden | Droits insuffisants |
| 404 | Not Found | Ressource inexistante |
| 409 | Conflict | Données en conflit (ex: email déjà utilisé) |
| 500 | Server Error | Contacter l'équipe technique |

---

## 📁 Structure du projet

### **Front-End (React)**

```
src/
├── app/
│   ├── routes.jsx              # Configuration React Router
│   └── store.js                # Zustand store (state global)
│
├── features/                   # Modules métier (Feature-Based)
│   ├── auth/
│   │   └── pages/
│   │       ├── Login.jsx       # Page de connexion
│   │       └── Register.jsx    # Page d'inscription
│   ├── game/
│   │   ├── pages/
│   │   │   ├── Home.jsx        # Catalogue avec filtres
│   │   │   ├── GameDetails.jsx# Fiche détaillée d'un jeu
│   │   │   ├── GamePage.jsx   # Lecteur de jeu (iframe)
│   │   │   └── Leaderboard.jsx# Classement par jeu
│   ├── profile/
│   │   ├── pages/
│   │   │   └── ProfilePage.jsx # Profil + abonnement
│   │   └── components/
│   │       └── GamificationStats.jsx # Points, badges, niveau
│   ├── billing/
│   │   └── pages/
│   │       └── PricingPage.jsx # Plans premium
│   └── admin/
│       ├── pages/
│       │   └── AdminDashboard.jsx # Dashboard admin
│       └── components/
│           ├── AdminStats.jsx
│           ├── AdminUsers.jsx
│           ├── AdminGames.jsx
│           ├── AdminSubscriptions.jsx
│           └── AdminCategories.jsx
│
├── shared/                     # Code réutilisable
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation principale
│   │   ├── GameCard.jsx        # Carte de jeu
│   │   ├── Loader.jsx          # Spinner de chargement
│   │   ├── Modal.jsx           # Modale générique
│   │   ├── ProtectedRoute.jsx # Guard de route
│   │   └── ThemeToggle.jsx    # Switch clair/sombre
│   ├── hooks/
│   │   ├── useAuth.js          # Hook d'authentification
│   │   ├── useGame.js          # Hook de gestion des jeux
│   │   └── useTheme.js         # Hook de thème
│   ├── services/
│   │   ├── api.js              # Configuration Axios
│   │   ├── gameService.js      # API jeux
│   │   ├── scoreService.js     # API scores
│   │   ├── billingService.js   # API abonnements
│   │   ├── gamificationService.js # API gamification
│   │   ├── adminService.js     # API administration
│   │   └── categoryService.js  # API catégories
│   └── utils/
│       ├── constants.js        # Constantes globales
│       └── helpers.js          # Fonctions utilitaires
│
├── layouts/
│   ├── AuthLayout.jsx          # Layout sans navbar
│   └── MainLayout.jsx          # Layout avec navbar
│
└── assets/
    └── images/
        ├── Logo.png
        ├── snake.svg
        ├── tetris.svg
        ├── pong.svg
        ├── cyber-runner.svg
        ├── click-as-fast.svg
        ├── tic-tac-toe.svg
        └── index.js            # Export centralisé
```

### **Back-End (Spring Boot)**

```
src/main/java/com/gamezone/
├── auth/
│   ├── controller/
│   │   └── AuthController.java
│   ├── service/
│   │   └── AuthService.java
│   ├── dto/
│   │   ├── LoginRequest.java
│   │   ├── RegisterRequest.java
│   │   └── AuthResponse.java
│   └── security/
│       ├── JwtTokenProvider.java
│       ├── JwtAuthenticationFilter.java
│       └── SecurityConfig.java
│
├── game/
│   ├── controller/
│   │   ├── GameController.java
│   │   └── CategoryController.java
│   ├── service/
│   │   ├── GameService.java
│   │   └── CategoryService.java
│   ├── repository/
│   │   ├── GameRepository.java
│   │   └── CategoryRepository.java
│   ├── entity/
│   │   ├── Game.java
│   │   └── Category.java
│   └── dto/
│       ├── GameDTO.java
│       └── CategoryDTO.java
│
├── score/
│   ├── controller/
│   │   └── ScoreController.java
│   ├── service/
│   │   └── ScoreService.java
│   ├── repository/
│   │   └── ScoreRepository.java
│   ├── entity/
│   │   └── Score.java
│   └── dto/
│       └── ScoreDTO.java
│
├── billing/
│   ├── controller/
│   │   └── SubscriptionController.java
│   ├── service/
│   │   └── BillingService.java
│   ├── repository/
│   │   ├── SubscriptionRepository.java
│   │   └── PaymentTransactionRepository.java
│   ├── entity/
│   │   ├── Subscription.java
│   │   └── PaymentTransaction.java
│   └── dto/
│       └── SubscriptionDTO.java
│
├── gamification/
│   ├── controller/
│   │   └── GamificationController.java
│   ├── service/
│   │   ├── GamificationService.java
│   │   ├── BadgeService.java
│   │   └── NotificationService.java
│   ├── repository/
│   │   ├── UserStatsRepository.java
│   │   ├── BadgeRepository.java
│   │   ├── UserBadgeRepository.java
│   │   └── NotificationRepository.java
│   ├── entity/
│   │   ├── UserStats.java
│   │   ├── Badge.java
│   │   ├── UserBadge.java
│   │   └── Notification.java
│   └── dto/
│       └── GamificationStatsDTO.java
│
├── admin/
│   ├── controller/
│   │   └── AdminController.java
│   └── service/
│       └── AdminService.java
│
├── user/
│   ├── controller/
│   │   └── ProfileController.java
│   ├── service/
│   │   └── UserService.java
│   ├── repository/
│   │   └── UserRepository.java
│   ├── entity/
│   │   └── User.java
│   └── dto/
│       └── UserDTO.java
│
├── config/
│   ├── CorsConfig.java         # Configuration CORS
│   ├── WebMvcConfig.java       # Configuration MVC
│   └── FileStorageConfig.java  # Configuration uploads
│
└── exception/
    ├── GlobalExceptionHandler.java
    ├── ResourceNotFoundException.java
    └── UnauthorizedException.java
```

---

## 📐 Conventions de code

### **Naming Conventions**

#### Front-End (React)
```javascript
// Composants : PascalCase
export default function GameCard({ game }) { }

// Hooks : camelCase avec préfixe "use"
export function useAuth() { }

// Services : camelCase avec suffixe "Service"
const gameService = { ... };

// Constantes : UPPER_SNAKE_CASE
const API_BASE_URL = "http://localhost:8080";

// Variables/fonctions : camelCase
const handleSubmit = () => { };
```

#### Back-End (Java)
```java
// Classes : PascalCase
public class GameService { }

// Méthodes : camelCase
public GameDTO getGameBySlug(String slug) { }

// Constantes : UPPER_SNAKE_CASE
private static final String JWT_SECRET = "...";

// Packages : lowercase
package com.gamezone.game.service;
```

### **Git Commit Messages**

Suivre la convention **Conventional Commits** :

```
<type>(<scope>): <subject>

[optional body]
[optional footer]
```

**Types :**
- `feat`: Nouvelle fonctionnalité
- `fix`: Correction de bug
- `docs`: Documentation
- `style`: Formatage (pas de changement de code)
- `refactor`: Refactoring
- `test`: Ajout/modification de tests
- `chore`: Maintenance (build, config, etc.)

**Exemples :**
```bash
git commit -m "feat(auth): add JWT refresh token endpoint"
git commit -m "fix(game): resolve iframe postMessage race condition"
git commit -m "docs(readme): update installation instructions"
```

### **Code Style**

#### JavaScript/React
- **ESLint** : Configuration Airbnb + règles React
- **Prettier** : Formateur automatique
- **2 espaces** pour l'indentation
- **Single quotes** pour les strings
- **Trailing commas** activé

#### Java/Spring
- **Google Java Style Guide**
- **4 espaces** pour l'indentation
- **Lombok** pour réduire le boilerplate
- **JavaDoc** pour les méthodes publiques

---

## 🗺 Roadmap

### **Version 1.0 (Actuelle) - MVP** ✅
- [x] Authentification JWT
- [x] Catalogue de jeux avec filtres
- [x] Système de scores et leaderboards
- [x] Gamification (points, niveaux, badges)
- [x] Abonnement premium
- [x] Panel d'administration
- [x] Mode clair/sombre

### **Version 1.1 (Q2 2025)** 🚧
- [ ] Système de messagerie entre joueurs
- [ ] Achievements personnalisés par jeu
- [ ] Notifications push (Web Push API)
- [ ] Système de commentaires et notes
- [ ] Export de statistiques (PDF/Excel)
- [ ] Mode tournoi (compétitions planifiées)

### **Version 2.0 (Q3 2025)** 🔮
- [ ] Mode multijoueur en temps réel (WebSocket)
- [ ] Éditeur de jeux en ligne (low-code)
- [ ] Marketplace de jeux communautaires
- [ ] Intégration Discord/Twitch
- [ ] API publique pour développeurs tiers
- [ ] Application mobile (React Native)

### **Améliorations continues**
- [ ] Optimisation SEO (Server-Side Rendering)
- [ ] Tests E2E automatisés (Cypress)
- [ ] CI/CD avec GitHub Actions
- [ ] Dockerisation complète
- [ ] Monitoring (Prometheus + Grafana)
- [ ] A/B Testing framework

---

## 🤝 Contributions

Les contributions sont les bienvenues ! Pour contribuer :

### **Workflow Git**

1. **Forker** le dépôt
2. Créer une **branche feature** :
   ```bash
   git checkout -b feat/amazing-feature
   ```
3. **Commiter** les changements :
   ```bash
   git commit -m "feat(game): add power-ups system"
   ```
4. **Pusher** vers la branche :
   ```bash
   git push origin feat/amazing-feature
   ```
5. Ouvrir une **Pull Request**

### **Guidelines de contribution**

- ✅ Suivre les conventions de code
- ✅ Ajouter des tests si nécessaire
- ✅ Mettre à jour la documentation
- ✅ Vérifier que le build passe
- ✅ Décrire clairement les changements

### **Code Review Checklist**

- [ ] Le code respecte les conventions
- [ ] Les tests passent (`npm test` / `./mvnw test`)
- [ ] Pas de console.log() oubliés
- [ ] Pas de secrets/credentials en dur
- [ ] Documentation mise à jour
- [ ] Commit messages descriptifs

---

## 🐛 Bugs connus

| Priorité | Description | Workaround |
|----------|-------------|------------|
| 🔴 High | Parfois le score ne se soumet pas si connexion lente | Recharger la page de jeu |
| 🟡 Medium | Miniatures SVG ne s'affichent pas sur Safari < 15 | Utiliser PNG en fallback |
| 🟢 Low | Animation de niveau qui lag sur mobile bas de gamme | Désactiver les animations |

**Rapporter un bug :** [GitHub Issues](https://github.com/votre-username/gamezone/issues)

---

## 📄 Licence

Ce projet est sous licence **MIT**. Voir le fichier [LICENSE](LICENSE) pour plus de détails.

```
MIT License

Copyright (c) 2025 Bilal & Haitam Khouna

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🙏 Remerciements

- **EMSI Rabat** - Pour l'encadrement du projet
- **Superviseurs académiques** - Pour leurs conseils techniques
- **Communauté Open Source** - Pour les librairies utilisées
- **Camarades de promotion** - Pour les tests et feedbacks

---

## 📞 Contact

**Équipe de développement :**

- **Bilal** - Développeur Back-End  
  📧 Email : [bilal@emsi.ma](mailto:bilal@emsi.ma)  
  🔗 LinkedIn : [linkedin.com/in/bilal-dev](https://linkedin.com/in/bilal-dev)

- **Haitam Khouna** - Développeur Front-End  
  📧 Email : [haitam.khouna@emsi.ma](mailto:haitam.khouna@emsi.ma)  
  🔗 LinkedIn : [linkedin.com/in/haitam-khouna](https://linkedin.com/in/haitam-khouna)

**Liens du projet :**
- 🌐 Site web : [gamezone.emsi.ma](https://gamezone.emsi.ma) *(à venir)*
- 📦 Repository : [github.com/votre-username/gamezone](https://github.com/votre-username/gamezone)
- 📖 Documentation : [docs.gamezone.com](https://docs.gamezone.com) *(à venir)*

---

<div align="center">

**Fait avec ❤️ par l'équipe GameZone**

⭐ **N'oubliez pas de star le projet si vous l'avez trouvé utile !** ⭐

[⬆ Retour en haut](#-gamezone---plateforme-de-mini-jeux-en-ligne)

</div>