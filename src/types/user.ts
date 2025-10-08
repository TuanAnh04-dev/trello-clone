export interface User {
  _id: string;
  name: string;
  email: string;
  password_hash: string;
  avatar_url: string;
  created_at: string;
  updated_at: string;
}

export interface UserBasic {
  id: string;
  email: string;
  name: string;
  avatar_url: string;
  phone: string;
  is_admin: boolean;
  language: string;
  subscribe_to_cards: boolean;
}