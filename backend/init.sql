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

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_name ON products(name);

-- Données d'exemple
INSERT INTO products (name, description, price, category, image_url, stock, is_active) VALUES
('iPhone 15 Pro', 'Dernier smartphone Apple avec puce A17 Pro', 999.99, 'electronics', 'https://example.com/iphone15.jpg', 50, true),
('MacBook Air M2', 'Ordinateur portable ultra-fin avec puce Apple M2', 1299.99, 'electronics', 'https://example.com/macbook.jpg', 25, true),
('T-shirt Bio Homme', 'T-shirt en coton biologique, coupe moderne', 29.99, 'clothing', 'https://example.com/tshirt.jpg', 100, true),
('Robe d''été Femme', 'Robe légère parfaite pour l''été', 89.99, 'clothing', 'https://example.com/robe.jpg', 75, true),
('Python pour les nuls', 'Apprendre Python facilement et rapidement', 35.00, 'books', 'https://example.com/python.jpg', 45, true),
('Clean Code', 'Livre sur les bonnes pratiques de développement', 42.99, 'books', 'https://example.com/cleancode.jpg', 30, true),
('Lampe LED Bureau', 'Lampe de bureau LED réglable avec port USB', 45.99, 'home', 'https://example.com/lampe.jpg', 60, true),
('Coussin Déco', 'Coussin décoratif pour salon, plusieurs couleurs', 19.99, 'home', 'https://example.com/coussin.jpg', 120, true);
