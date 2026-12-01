export interface Category { id: string; name: string; icon: string }
export interface Ingredient { id: string; name: string; icon: string }

export interface Dish {
  id: string;
  name: string;
  category: string;
  price: number;
  rating: number;
  emoji: string;
  description: string;
  ingredients: Ingredient[];
  restaurantId?: string;
  restaurantName?: string;
}

export interface RestaurantSummary {
  id: string;
  name: string;
  emoji: string;
  color: string;
  cuisines: string[];
  rating: number;
  freeDelivery: boolean;
  deliveryMinutes: number;
  description: string;
  categories: string[];
  dishesCount: number;
}
export interface Restaurant extends Omit<RestaurantSummary, "dishesCount"> { dishes: Dish[] }

export type Size = 10 | 14 | 16;
export interface CartItem {
  key: string;
  dish: Dish;
  size: Size;
  qty: number;
  restaurantName: string;
}
export interface Order {
  id: string;
  restaurantName: string;
  items: CartItem[];
  total: number;
  status: "ongoing" | "completed" | "canceled";
  date: string;
}
