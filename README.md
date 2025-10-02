# Mini-Store - Application E-commerce

## Description

Mini-Store est une application e-commerce complète développée avec FastAPI (backend) et Angular 18 (frontend). L'application permet la gestion de produits, un système de panier avec persistance locale, l'authentification des utilisateurs et la validation de commandes.

## Architecture

### Backend (FastAPI)
- **API REST** avec FastAPI
- **Base de données** PostgreSQL
- **Authentication** JWT avec OAuth2
- **Architecture Clean** avec séparation des responsabilités
- **Documentation API** automatique avec Swagger/OpenAPI

### Frontend (Angular 18)
- **Framework** Angular 18 avec architecture modulaire
- **Design** Responsive avec Tailwind CSS
- **State Management** Services avec RxJS
- **Routing** avec lazy loading
- **Interceptors** HTTP pour l'authentification et gestion d'erreurs

## Fonctionnalités

### ✅ Fonctionnalités Implémentées
- **Liste produits** avec pagination
- **Détail produit** avec vue dédiée
- **Recherche et filtres** par catégorie et nom
- **Système de panier** (ajout, modification quantités, suppression)
- **Persistance locale** du panier (localStorage)
- **Authentification** complète (login/register)
- **Validation de commandes** (POST /orders)
- **Historique des commandes** pour utilisateurs connectés
- **Design responsive** pour mobile, tablette et desktop

### 🚀 Améliorations Proposées

1. **Système de notation et avis clients**
   - Permettre aux utilisateurs de noter et commenter les produits
   - Afficher la moyenne des notes sur la liste et détail produit
   - **Justification** : Améliore la confiance des clients et aide à la décision d'achat

2. **Gestion avancée du stock avec notifications**
   - Notifications en temps réel pour les ruptures de stock
   - Alertes pour les administrateurs quand le stock est faible
   - **Justification** : Évite les commandes impossibles à honorer et améliore la gestion des stocks

## Installation et Déploiement

### Prérequis
- Docker et Docker Compose
- Git

### 🐳 Déploiement avec Docker

1. **Cloner le repository**
```bash
git clone <votre-repo-url>
cd mini-store
```

2. **Lancer l'application**
```bash
docker-compose up --build
```

3. **Accéder aux services**
- **Frontend** : http://localhost:4200
- **Backend API** : http://localhost:8000
- **Documentation API** : http://localhost:8000/docs
- **Base de données** : localhost:5432

### 🛠️ Développement Local

#### Backend
```bash
cd backend
python -m venv venv
source venv/bin/activate  # Linux/Mac
# ou venv\Scripts\activate  # Windows
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

#### Frontend
```bash
cd frontend
npm install
ng serve --host 0.0.0.0 --port 4200
```

## Structure du Projet

```
mini-store/
├── backend/                 # API FastAPI
│   ├── app/
│   │   ├── core/           # Configuration, database, security
│   │   ├── models/         # Modèles SQLAlchemy
│   │   ├── schemas/        # Schémas Pydantic
│   │   ├── crud/          # Opérations CRUD
│   │   ├── api/           # Endpoints API
│   │   └── main.py        # Point d'entrée FastAPI
│   ├── requirements.txt
│   └── Dockerfile
├── frontend/               # Application Angular
│   ├── src/app/
│   │   ├── core/          # Services, guards, interceptors
│   │   ├── features/      # Modules fonctionnels
│   │   ├── shared/        # Composants partagés
│   │   └── layouts/       # Mise en page
│   ├── package.json
│   └── Dockerfile
├── docker-compose.yml     # Configuration Docker
└── README.md
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Connexion utilisateur
- `POST /api/v1/auth/register` - Inscription utilisateur
- `GET /api/v1/auth/me` - Profil utilisateur connecté

### Products
- `GET /api/v1/products` - Liste des produits (avec filtres)
- `GET /api/v1/products/{id}` - Détail d'un produit
- `POST /api/v1/products` - Créer un produit (authentifié)
- `PUT /api/v1/products/{id}` - Modifier un produit (authentifié)
- `DELETE /api/v1/products/{id}` - Supprimer un produit (authentifié)

### Orders
- `POST /api/v1/orders` - Créer une commande (authentifié)
- `GET /api/v1/orders` - Historique des commandes (authentifié)
- `GET /api/v1/orders/{id}` - Détail d'une commande (authentifié)

## Technologies Utilisées

### Backend
- **FastAPI** - Framework web moderne et performant
- **SQLAlchemy** - ORM Python
- **PostgreSQL** - Base de données relationnelle
- **Pydantic** - Validation des données
- **JWT** - Authentification par tokens
- **Uvicorn** - Serveur ASGI

### Frontend
- **Angular 18** - Framework frontend moderne
- **TypeScript** - Langage typé
- **Tailwind CSS** - Framework CSS utility-first
- **RxJS** - Programmation réactive
- **Angular Material** - Composants UI (optionnel)

### DevOps
- **Docker** - Containerisation
- **Docker Compose** - Orchestration multi-conteneurs
- **Nginx** - Serveur web pour le frontend

## Bonnes Pratiques Implémentées

### Architecture Backend
- **Clean Architecture** avec séparation des couches
- **Repository Pattern** avec CRUD génériques
- **Dependency Injection** avec FastAPI
- **Validation des données** avec Pydantic
- **Gestion des erreurs** centralisée
- **Documentation API** automatique

### Architecture Frontend
- **Modular Architecture** avec feature modules
- **Lazy Loading** pour l'optimisation
- **Reactive Programming** avec RxJS
- **Type Safety** avec TypeScript
- **Error Handling** avec interceptors
- **State Management** avec services

### Sécurité
- **Authentication JWT** sécurisée
- **Password hashing** avec bcrypt
- **CORS** configuré
- **Guards** pour la protection des routes
- **Interceptors** pour l'ajout automatique des tokens

## Tests

### Backend
```bash
cd backend
pytest
```

### Frontend
```bash
cd frontend
npm test
ng e2e
```

## Configuration

### Variables d'Environnement Backend
- `DATABASE_URL` - URL de connexion PostgreSQL
- `SECRET_KEY` - Clé secrète pour JWT
- `ALLOWED_HOSTS` - Hosts autorisés pour CORS

### Configuration Frontend
- `apiUrl` - URL de l'API backend dans `environment.ts`

## Monitoring et Logs

### Health Checks
- **Backend** : `GET /health`
- **Database** : Intégré dans docker-compose

### Logs
- Les logs sont disponibles via `docker-compose logs [service]`

## Migration et Données d'Exemple

### Initialisation de la Base
```sql
-- init.sql (exécuté automatiquement)
INSERT INTO products (name, description, price, category, stock, is_active) VALUES
('iPhone 15', 'Dernier smartphone Apple', 999.99, 'electronics', 50, true),
('T-shirt Bio', 'T-shirt en coton bio', 29.99, 'clothing', 100, true),
('Livre Python', 'Apprendre Python facilement', 35.00, 'books', 25, true),
('Lampe LED', 'Lampe de bureau LED', 45.99, 'home', 30, true);
```

### Utilisateur de Test
```json
{
  "email": "test@example.com",
  "username": "testuser",
  "password": "password123",
  "full_name": "Utilisateur Test"
}
```

## Performance

### Backend
- **Pagination** sur toutes les listes
- **Indexation** des champs de recherche
- **Connection pooling** SQLAlchemy
- **Async/await** pour les opérations non-bloquantes

### Frontend
- **Lazy loading** des modules
- **OnPush** change detection strategy
- **Tree shaking** pour optimiser le bundle
- **Service Workers** (prêt pour PWA)

## Déploiement Production

### Modifications Recommandées
1. **Sécurité**
   - Changer `SECRET_KEY`
   - Utiliser HTTPS
   - Configurer un reverse proxy

2. **Performance**
   - Utiliser un CDN
   - Optimiser les images
   - Mise en cache Redis

3. **Monitoring**
   - Logs centralisés
   - Monitoring des performances
   - Alertes automatiques

## Support et Contribution

### Issues
Créer une issue dans le repository pour :
- Bug reports
- Feature requests
- Questions techniques

### Pull Requests
1. Fork le projet
2. Créer une branche feature
3. Commiter les changements
4. Pousser vers la branche
5. Ouvrir une Pull Request

## Licence

MIT License - voir le fichier LICENSE pour plus de détails.

## Auteur

Développé pour le test technique Mini-Store.

