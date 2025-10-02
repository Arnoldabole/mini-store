export interface User {
    id: number;
    email: string;
    username: string;
    full_name?: string;
    is_active: boolean;
    created_at: string;
  }
  
  export interface UserCreate {
    email: string;
    username: string;
    password: string;
    full_name?: string;
    is_active?: boolean;
  }
  
  export interface LoginRequest {
    username: string;
    password: string;
  }
  
  export interface AuthResponse {
    access_token: string;
    token_type: string;
  }