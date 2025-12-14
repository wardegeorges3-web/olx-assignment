export interface Ad {
  id: string;
  title: string;
  price: string;
  currency: string;
  location: string;
  date: string;
  image: string;
  featured?: boolean;
  category: string;
}

export const sampleAds: Ad[] = [
  {
    id: "car-1",
    title: "BMW 320i 2021 Sport Line - Excellent Condition",
    price: "45000",
    currency: "USD",
    location: "Beirut",
    date: "Today",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    featured: true,
    category: "cars",
  },
  {
    id: "car-2",
    title: "Mercedes C200 2020 AMG Package",
    price: "52000",
    currency: "USD",
    location: "Jounieh",
    date: "2 days ago",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    category: "cars",
  },
  {
    id: "car-3",
    title: "Toyota Corolla 2022 - Low Mileage",
    price: "28000",
    currency: "USD",
    location: "Tripoli",
    date: "3 days ago",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    category: "cars",
  },
  {
    id: "car-4",
    title: "Honda Civic 2023 RS Turbo - Brand New",
    price: "35000",
    currency: "USD",
    location: "Sidon",
    date: "4 days ago",
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop",
    featured: true,
    category: "cars",
  },

  {
    id: "prop-1",
    title: "Modern 3BR Apartment in Achrafieh - Sea View",
    price: "350000",
    currency: "USD",
    location: "Achrafieh",
    date: "Today",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    featured: true,
    category: "properties",
  },
  {
    id: "prop-2",
    title: "Luxury Villa with Pool - Rabieh",
    price: "1200000",
    currency: "USD",
    location: "Rabieh",
    date: "Yesterday",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    category: "properties",
  },
  {
    id: "prop-3",
    title: "2BR Apartment for Rent - Hamra",
    price: "800",
    currency: "USD",
    location: "Hamra",
    date: "2 days ago",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    category: "properties",
  },
  {
    id: "prop-4",
    title: "Office Space 150m² - Downtown Beirut",
    price: "2500",
    currency: "USD",
    location: "Downtown",
    date: "5 days ago",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400&h=300&fit=crop",
    category: "properties",
  },

  {
    id: "mobile-1",
    title: "iPhone 15 Pro Max 256GB - Natural Titanium",
    price: "1400",
    currency: "USD",
    location: "Beirut",
    date: "Today",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
    featured: true,
    category: "mobiles",
  },
  {
    id: "mobile-2",
    title: "Samsung Galaxy S24 Ultra - Titanium Black",
    price: "1200",
    currency: "USD",
    location: "Tripoli",
    date: "Yesterday",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
    category: "mobiles",
  },
  {
    id: "mobile-3",
    title: "iPhone 14 Pro 128GB - Deep Purple",
    price: "900",
    currency: "USD",
    location: "Jounieh",
    date: "3 days ago",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
    category: "mobiles",
  },
  {
    id: "mobile-4",
    title: "Google Pixel 8 Pro - Obsidian",
    price: "850",
    currency: "USD",
    location: "Sidon",
    date: "4 days ago",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=400&h=300&fit=crop",
    category: "mobiles",
  },
];

export const getAdsByCategory = (category: string): Ad[] => {
  return sampleAds.filter((ad) => ad.category === category);
};

export const getFeaturedAds = (): Ad[] => {
  return sampleAds.filter((ad) => ad.featured);
};
