export interface OrderItem {
    product_id: number;
    quantity: number;
    unit_price: number;
  }
  
  export interface OrderCreate {
    items: OrderItem[];
    shipping_address?: string;
  }
  
  export interface Order {
    id: number;
    user_id: number;
    total_amount: number;
    status: string;
    shipping_address?: string;
    created_at: string;
    updated_at?: string;
    items: OrderItem[];
  }
  