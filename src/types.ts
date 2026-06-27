export interface User {
  id: string;
  email: string;
  role: 'creator' | 'buyer';
  store_name?: string;
  store_slug?: string;
  bio?: string;
  avatar_url?: string;
  banner_color?: string;
  ccp_number?: string;
  ccp_key?: string;
  baridimob_rip?: string;
  created_at: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  color: string;
  icon: string;
}

export interface Product {
  id: string;
  creator_id: string;
  creator_name?: string;
  creator_avatar?: string;
  title: string;
  slug: string;
  description: string;
  price_dzd: number;
  category_id: string;
  category_name?: string;
  cover_url: string;
  file_url: string;
  status: 'active' | 'draft';
  rating_avg: number;
  review_count: number;
  sales_count: number;
  created_at: string;
}

export interface Order {
  id: string;
  product_id: string;
  product_title?: string;
  product_cover?: string;
  creator_id: string;
  buyer_id: string;
  buyer_email: string;
  amount_dzd: number;
  payment_status: 'paid' | 'pending' | 'failed';
  chargily_checkout_id?: string;
  download_token?: string;
  created_at: string;
}

export interface Download {
  id: string;
  order_id: string;
  product_id: string;
  token: string;
  download_count: number;
  expires_at: string;
  created_at: string;
}

export interface Review {
  id: string;
  product_id: string;
  buyer_id: string;
  buyer_email: string;
  rating: number;
  comment: string;
  created_at: string;
}

export interface Payout {
  id: string;
  creator_id: string;
  amount_dzd: number;
  status: 'pending' | 'approved' | 'rejected';
  method: 'ccp' | 'baridimob';
  details: {
    ccp_number?: string;
    ccp_key?: string;
    baridimob_rip?: string;
    name?: string;
  };
  created_at: string;
}

export interface CreatorPage {
  id: string;
  creator_id: string;
  store_name: string;
  store_slug: string;
  bio: string;
  avatar_url: string;
  banner_color: string;
  social_links: {
    facebook?: string;
    instagram?: string;
    youtube?: string;
    twitter?: string;
  };
  created_at: string;
}
