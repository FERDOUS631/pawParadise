export interface Product {
  id: string;
  name: string;
  price: number;
  category: 'Dog' | 'Cat' | 'Bird' | 'Small Pets';
  image: string;
  description: string;
}

export interface Pet {
  id: string;
  name: string;
  breed: string;
  age: string;
  image: string;
  location: string;
  type: 'Dog' | 'Cat' | 'Bird' | 'Small Pets';
}

export interface LostPet {
  id: string;
  name: string;
  lastSeen: string;
  location: string;
  image: string;
  status: 'Lost' | 'Found';
}

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Premium Orthopedic Dog Bed',
    price: 89.99,
    category: 'Dog',
    image: 'https://images.unsplash.com/photo-1541599540903-216a46ca1dc0?auto=format&fit=crop&q=80&w=400',
    description: 'Ultra-soft memory foam for maximum comfort.'
  },
  {
    id: '2',
    name: 'Interactive Cat Tree',
    price: 124.50,
    category: 'Cat',
    image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&q=80&w=400',
    description: 'Multi-level playground for your feline friend.'
  },
  {
    id: '3',
    name: 'Organic Bird Seed Mix',
    price: 19.99,
    category: 'Bird',
    image: 'https://images.unsplash.com/photo-1522858547137-f1dcec554f55?auto=format&fit=crop&q=80&w=400',
    description: 'Nutrient-rich seeds for all bird types.'
  },
  {
    id: '4',
    name: 'Hamster Adventure Tunnel',
    price: 15.00,
    category: 'Small Pets',
    image: 'https://images.unsplash.com/photo-1548767797-d8c844163c4c?auto=format&fit=crop&q=80&w=400',
    description: 'Fun and safe tunnels for small explorers.'
  },
  {
    id: '5',
    name: 'Smart Pet Water Fountain',
    price: 45.00,
    category: 'Dog',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&q=80&w=400',
    description: 'Filtered water to keep your pets hydrated.'
  },
  {
    id: '6',
    name: 'Luxury Cat Grooming Kit',
    price: 32.00,
    category: 'Cat',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400',
    description: 'Professional tools for a shiny coat.'
  }
];

export const ADOPTABLE_PETS: Pet[] = [
  {
    id: 'p1',
    name: 'Luna',
    breed: 'Golden Retriever',
    age: '2 years',
    image: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=400',
    location: 'Kushtia, khulna',
    type: 'Dog'
  },
  {
    id: 'p2',
    name: 'Oliver',
    breed: 'Maine Coon',
    age: '1 year',
    image: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?auto=format&fit=crop&q=80&w=400',
    location: 'Kushtia, khulna',
    type: 'Cat'
  },
  {
    id: 'p3',
    name: 'Sunny',
    breed: 'Cockatiel',
    age: '6 months',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30eba3?auto=format&fit=crop&q=80&w=400',
    location: 'Bheramara, Kushtia',
    type: 'Bird'
  }
];

export const LOST_PETS: LostPet[] = [
  {
    id: 'l1',
    name: 'Max',
    lastSeen: '2 hours ago',
    location: 'Kushtia park',
    image: 'https://images.unsplash.com/photo-1537151608828-ea2b11777ee8?auto=format&fit=crop&q=80&w=400',
    status: 'Lost'
  },
  {
    id: 'l2',
    name: 'Bella',
    lastSeen: 'Yesterday',
    location: 'Kushtia, khulna',
    image: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&q=80&w=400',
    status: 'Found'
  }
];
