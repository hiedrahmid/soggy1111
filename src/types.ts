export interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  category: 'lamb' | 'chicken' | 'family' | 'specials';
  badge?: string;
  servingSize: string;
  preparationTime: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  rating: number;
  text: string;
  date: string;
  city: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface GalleryItem {
  id: string;
  image: string;
  title: string;
  category: 'dish' | 'atmosphere' | 'preparation';
}
