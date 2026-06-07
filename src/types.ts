export interface Product {
  id: string;
  name: string;
  brand: string;
  category: "Mobiles" | "Electronics" | "Clothing" | "Footwear" | "Home & Kitchen";
  imageUrl: string;
  price: number;
  amazonUrl: string;
  flipkartUrl: string;
  description: string;
  rating: number; // e.g., 4.5
  reviewsCount: number;
  specifications: { label: string; value: string }[];
  pros: string[];
  cons: string[];

  // Backward compatibility phone fields
  score?: number;
  display?: string;
  processor?: string;
  ram?: string;
  storage?: string;
  rearCamera?: string;
  frontCamera?: string;
  battery?: string;
  os?: string;
}

export type Phone = Product; // Backward compatibility alias

export interface ContactSubmission {
  id: string;
  name: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface SessionInfo {
  token: string;
  username: string;
}
