
-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    username VARCHAR(100) UNIQUE NOT NULL,
    hashed_password VARCHAR(255) NOT NULL,
    full_name VARCHAR(255),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table des produits
CREATE TABLE IF NOT EXISTS products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    price DECIMAL(10,2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    image_url VARCHAR(500),
    stock INTEGER DEFAULT 0,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table des commandes
CREATE TABLE IF NOT EXISTS orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    total_amount DECIMAL(10,2) NOT NULL,
    status VARCHAR(50) DEFAULT 'pending',
    shipping_address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Table des articles de commande
CREATE TABLE IF NOT EXISTS order_items (
    id SERIAL PRIMARY KEY,
    order_id INTEGER REFERENCES orders(id) ON DELETE CASCADE,
    product_id INTEGER REFERENCES products(id),
    quantity INTEGER NOT NULL,
    unit_price DECIMAL(10,2) NOT NULL
);

-- Index pour optimisation
CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_username ON users(username);

-- Données d'exemple
INSERT INTO products (name, description, price, category, image_url, stock, is_active) VALUES
('iPhone 15 Pro', 'Dernier smartphone Apple avec puce A17 Pro', 999.99, 'electronics', 'https://via.placeholder.com/300x300/007bff/ffffff?text=iPhone+15', 50, true),
('MacBook Air M2', 'Ordinateur portable ultra-fin avec puce Apple M2', 1299.99, 'electronics', 'https://via.placeholder.com/300x300/28a745/ffffff?text=MacBook+Air', 25, true),
('T-shirt Bio Homme', 'T-shirt en coton biologique, coupe moderne', 29.99, 'clothing', 'https://via.placeholder.com/300x300/dc3545/ffffff?text=T-shirt', 100, true),
('Robe été Femme', 'Robe légère parfaite pour l''été', 89.99, 'clothing', 'https://via.placeholder.com/300x300/ffc107/000000?text=Robe', 75, true),
('Python pour les nuls', 'Apprendre Python facilement et rapidement', 35.00, 'books', 'https://via.placeholder.com/300x300/17a2b8/ffffff?text=Python+Book', 45, true),
('Clean Code', 'Livre sur les bonnes pratiques de développement', 42.99, 'books', 'https://via.placeholder.com/300x300/6f42c1/ffffff?text=Clean+Code', 30, true),
('Lampe LED Bureau', 'Lampe de bureau LED réglable avec port USB', 45.99, 'home', 'https://via.placeholder.com/300x300/6c757d/ffffff?text=Lampe+LED', 60, true),
('Coussin Déco', 'Coussin décoratif pour salon, plusieurs couleurs', 19.99, 'home', 'https://via.placeholder.com/300x300/fd7e14/ffffff?text=Coussin', 120, true),
('Casque Bluetooth', 'Casque audio sans fil avec réduction de bruit', 199.99, 'electronics', 'https://via.placeholder.com/300x300/0d6efd/ffffff?text=Casque', 40, true),
('Livre JavaScript', 'Maîtriser JavaScript moderne ES6+', 45.00, 'books', 'https://via.placeholder.com/300x300/198754/ffffff?text=JS+Book', 35, true)
ON CONFLICT DO NOTHING;

-- Créer un utilisateur de test (mot de passe: password123)
-- Le hash correspond au mot de passe 'password123' avec bcrypt
INSERT INTO users (email, username, full_name, hashed_password, is_active) VALUES
('test@example.com', 'testuser', 'Utilisateur Test', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj9zLO9GqRy2', true),
('admin@ministore.com', 'admin', 'Administrateur', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj9zLO9GqRy2', true),
('john.doe@email.com', 'johndoe', 'John Doe', '$2b$12$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/LewdBPj9zLO9GqRy2', true)
ON CONFLICT DO NOTHING;

-- Message de succès
SELECT 'Base de données Mini-Store initialisée avec succès!' as message;
SELECT COUNT(*) as total_products FROM products;
SELECT COUNT(*) as total_users FROM users;