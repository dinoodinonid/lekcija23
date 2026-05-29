
export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  image?: string;
  description?: string;
}


export const phones: Product[] = [
  { id: '1', name: 'iPhone 15 Pro', brand: 'Apple', price: 1299, description: 'A17 Pro chip, Titanium design' },
  { id: '2', name: 'iPhone 15 Pro Max', brand: 'Apple', price: 1499, description: 'Largest display, best battery' },
  { id: '3', name: 'iPhone 15', brand: 'Apple', price: 999, description: 'Dynamic Island, A16 chip' },
  { id: '4', name: 'iPhone 14', brand: 'Apple', price: 799, description: 'A15 chip, great camera' },
  { id: '5', name: 'iPhone SE (3rd gen)', brand: 'Apple', price: 499, description: 'Compact, A15 chip' },
  { id: '6', name: 'Samsung Galaxy S24', brand: 'Samsung', price: 1099, description: 'AI features, Snapdragon 8 Gen 3' },
  { id: '7', name: 'Google Pixel 8', brand: 'Google', price: 799, description: 'Best camera, AI features' },
  { id: '8', name: 'OnePlus 12', brand: 'OnePlus', price: 899, description: 'Fast charging, great display' },
];


export const gamingProducts: Product[] = [
  { id: 'g1', name: 'PlayStation 5', brand: 'Sony', price: 549, description: 'Next-gen gaming console' },
  { id: 'g2', name: 'Xbox Series X', brand: 'Microsoft', price: 549, description: 'Most powerful Xbox' },
  { id: 'g3', name: 'Nintendo Switch OLED', brand: 'Nintendo', price: 349, description: 'Hybrid console, vivid screen' },
  { id: 'g4', name: 'Steam Deck', brand: 'Valve', price: 419, description: 'Handheld PC gaming' },
  { id: 'g5', name: 'PS5 DualSense Controller', brand: 'Sony', price: 79, description: 'Haptic feedback, adaptive triggers' },
  { id: 'g6', name: 'Xbox Elite Controller', brand: 'Microsoft', price: 179, description: 'Pro-level controller' },
  { id: 'g7', name: 'Gaming Chair', brand: 'Secretlab', price: 499, description: 'Ergonomic gaming chair' },
  { id: 'g8', name: 'Gaming Headset', brand: 'SteelSeries', price: 159, description: '7.1 surround sound' },
];


export const allProducts: Product[] = [...phones, ...gamingProducts];