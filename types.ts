export interface Category {
  id: string;
  name: string;
  icon?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  prices: {
    small: number;
    medium: number;
    large: number;
  };
  categoryId: string;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  comment: string;
  rating: number;
}
