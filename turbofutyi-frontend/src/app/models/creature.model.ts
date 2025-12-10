// Lény model
export interface Creature {
  id: number;
  name: string;
  description: string;
  category_id: number;
  category?: Category;
  abilities?: Ability[];
  gallery?: GalleryImage[];
  created_at?: string;
  updated_at?: string;
}

// Kategória model
export interface Category {
  id: number;
  name: string;
  description?: string;
}

// Képesség model
export interface Ability {
  id: number;
  name: string;
  description?: string;
}

// Galéria kép model
export interface GalleryImage {
  id: number;
  creature_id: number;
  image_path: string;
  created_at?: string;
}

// Kapcsolati üzenet model
export interface ContactMessage {
  id?: number;
  name: string;
  email: string;
  message: string;
  created_at?: string;
}
