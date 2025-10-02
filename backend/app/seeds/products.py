# app/seeds/products.py
from sqlalchemy.orm import Session
from app.models import Product

DATA = [
    # electronics
    {"name": "Samsung Galaxy A54", "description": 'Smartphone 6.4" AMOLED, 128 Go, double SIM', "price": 329.99, "category": "electronics", "image_url": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9", "stock": 25},
    {"name": "Apple AirPods Pro (2e gén.)", "description": "Écouteurs ANC avec boîtier USB-C", "price": 249.00, "category": "electronics", "image_url": "https://images.unsplash.com/photo-1588422333073-3b3b4a6c41c2", "stock": 40},
    {"name": "Sony WH-1000XM5", "description": "Casque Bluetooth à réduction de bruit", "price": 349.00, "category": "electronics", "image_url": "https://images.unsplash.com/photo-1518441902113-c1d3b3d5d0f0", "stock": 18},
    {"name": 'Lenovo IdeaPad 5 15"', "description": 'Laptop 15" Ryzen 7, 16 Go RAM, 512 Go SSD', "price": 799.00, "category": "electronics", "image_url": "https://images.unsplash.com/photo-1517336714731-489689fd1ca8", "stock": 10},

    # clothing
    {"name": "T-shirt coton unisexe", "description": "Coton 180 g/m², coupe classique", "price": 12.90, "category": "clothing", "image_url": "https://images.unsplash.com/photo-1520975916090-3105956dac38", "stock": 120},
    {"name": "Jean slim bleu", "description": "Denim stretch, taille mi-haute", "price": 39.90, "category": "clothing", "image_url": "https://images.unsplash.com/photo-1516826957135-700dedea698c", "stock": 80},
    {"name": "Sweat à capuche", "description": "Molleton brossé, poche kangourou", "price": 29.90, "category": "clothing", "image_url": "https://images.unsplash.com/photo-1520975922257-8bdf0a1a3a5a", "stock": 60},
    {"name": "Baskets blanches", "description": "Sneakers quotidiennes semelle caoutchouc", "price": 49.90, "category": "clothing", "image_url": "https://images.unsplash.com/photo-1528701800489-20be0b1e8d48", "stock": 45},

    # books
    {"name": "Pride and Prejudice", "description": "Jane Austen, domaine public", "price": 7.50, "category": "books", "image_url": "https://upload.wikimedia.org/wikipedia/commons/1/15/PrideAndPrejudiceTitlePage.jpg", "stock": 35},
    {"name": "The Art of War", "description": "Sun Tzu, domaine public", "price": 6.00, "category": "books", "image_url": "https://upload.wikimedia.org/wikipedia/commons/2/2a/Art_of_War_%28Chinese_Edition%29.jpg", "stock": 50},
    {"name": "Les Misérables", "description": "Victor Hugo, domaine public", "price": 9.00, "category": "books", "image_url": "https://upload.wikimedia.org/wikipedia/commons/6/6b/Hugo_-_Les_Mis%C3%A9rables_Tome_I_%281862%29.djvu/page1-1024px-Hugo_-_Les_Mis%C3%A9rables_Tome_I_%281862%29.djvu.jpg", "stock": 28},
    {"name": "Vingt mille lieues sous les mers", "description": "Jules Verne, domaine public", "price": 8.50, "category": "books", "image_url": "https://upload.wikimedia.org/wikipedia/commons/0/0b/20000_title_0a.jpg", "stock": 32},

    # home
    {"name": "Blender 1.5L", "description": "Bol en verre, 2 vitesses + pulse", "price": 34.90, "category": "home", "image_url": "https://images.unsplash.com/photo-1586201375754-1421e0aa2fda", "stock": 22},
    {"name": "Cafetière filtre 1.2L", "description": "Programmable, filtre permanent", "price": 29.00, "category": "home", "image_url": "https://images.unsplash.com/photo-1509042239860-f550ce710b93", "stock": 26},
    {"name": "Ampoule LED E27 9W", "description": "Blanc chaud 2700K, 806 lm", "price": 3.20, "category": "home", "image_url": "https://images.unsplash.com/photo-1483721310020-03333e577078", "stock": 300},
    {"name": "Fauteuil de bureau", "description": "Dossier mesh, hauteur réglable", "price": 119.00, "category": "home", "image_url": "https://images.unsplash.com/photo-1598300183876-4f63429bb1b9", "stock": 12},
]

def seed_products(db: Session):
    print("Seeding products...")
    existing = {p.name for p in db.query(Product.name).all()}
    to_add = [Product(**item) for item in DATA if item["name"] not in existing]
    if to_add:
        db.add_all(to_add)
        db.commit()

