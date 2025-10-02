export interface CartItem {
    id: number;
    name: string;
    price: number;
    quantity: number;
    image_url?: string;
    stock: number;
  }
  
  export interface Cart {
    items: CartItem[];
    total: number;
    itemCount: number;
  }