
export interface Product {
  id: string;
  name: string;
  price: number;
  costPrice: number;
  image: string;
  stock: number;
  views: number;
  category?: string;
}

export interface CartItem extends Product {
  quantity: number;
  selectedSize: string;
}

export interface Coupon {
  code: string;
  discount: number;
}

export interface Partner {
  name: string;
  code: string;
  clicks: number;
  sales: number;
  roi: 'High' | 'Low' | 'Mid';
}

export interface Fees {
  tax: number;
  gateway: number;
  packaging: number;
  shipping: number;
}

export interface Notification {
  msg: string;
  type: 'info' | 'error';
}
