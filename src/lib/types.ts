export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  images: string[];
  description: string;
  specifications: {
    weight: string;
    material: string;
    yardage: number;
    color: string;
  };
  collection?: string;
  data_ai_hint?: string;
}

export interface CartItem extends Product {
    quantity: number;
}
