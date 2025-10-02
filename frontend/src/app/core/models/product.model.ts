export interface Product {
    id: number;
    name: string;
    description?: string;
    price: number;
    category: string;
    image_url?: string;
    stock: number;
    is_active: boolean;
    created_at: string;
    updated_at?: string;
  }
  
  export interface ProductCreate {
    name: string;
    description?: string;
    price: number;
    category: string;
    image_url?: string;
    stock: number;
    is_active?: boolean;
  }
  
  export interface ProductUpdate {
    name?: string;
    description?: string;
    price?: number;
    category?: string;
    image_url?: string;
    stock?: number;
    is_active?: boolean;
  }