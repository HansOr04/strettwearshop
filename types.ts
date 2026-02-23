export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  position: {
    top: number; // Percentage from top (0-100)
    left: number; // Percentage from left (0-100)
  };
  link: string;
}

export interface HotspotProps {
  product: Product;
  isActive: boolean;
  onToggle: (id: string | null) => void;
}
