export type RoomCategory = 'Private room' | 'Shared room' | 'Studio'

export interface Room {
  id: string
  title: string
  location: string
  city: string
  monthlyRent: number
  category: RoomCategory
  bedrooms: number
  bathrooms: number
  image: string
  imageAlt: string
  amenities: string[]
  featured?: boolean
}

export const rooms: Room[] = [
  {
    id: 'makati-sunlit-studio',
    title: 'Sunlit studio near the city',
    location: 'Legazpi Village, Makati',
    city: 'Makati',
    monthlyRent: 18500,
    category: 'Studio',
    bedrooms: 1,
    bathrooms: 1,
    image:
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Bright studio apartment with a sofa and large windows',
    amenities: ['Wi-Fi ready', 'Air conditioning', 'Furnished'],
    featured: true,
  },
  {
    id: 'quezon-city-private-room',
    title: 'Quiet private room with a view',
    location: 'Teachers Village, Quezon City',
    city: 'Quezon City',
    monthlyRent: 9800,
    category: 'Private room',
    bedrooms: 1,
    bathrooms: 1,
    image:
      'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Comfortable private bedroom in a warm neutral palette',
    amenities: ['Wi-Fi ready', 'Shared kitchen', 'Laundry area'],
    featured: true,
  },
  {
    id: 'pasig-garden-room',
    title: 'Garden-side room in a shared home',
    location: 'Kapitolyo, Pasig',
    city: 'Pasig',
    monthlyRent: 8500,
    category: 'Shared room',
    bedrooms: 1,
    bathrooms: 1,
    image:
      'https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Airy shared living space with natural light and greenery',
    amenities: ['Garden access', 'Wi-Fi ready', 'Shared kitchen'],
    featured: true,
  },
  {
    id: 'mandaluyong-corner-room',
    title: 'Calm corner room, close to transit',
    location: 'Addition Hills, Mandaluyong',
    city: 'Mandaluyong',
    monthlyRent: 11500,
    category: 'Private room',
    bedrooms: 1,
    bathrooms: 1,
    image:
      'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Modern bedroom with a neatly made bed and soft daylight',
    amenities: ['Air conditioning', 'Furnished', '24/7 security'],
  },
  {
    id: 'makati-cozy-share',
    title: 'Easy-going shared space in Makati',
    location: 'Poblacion, Makati',
    city: 'Makati',
    monthlyRent: 7200,
    category: 'Shared room',
    bedrooms: 1,
    bathrooms: 1,
    image:
      'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Welcoming shared interior with a table and comfortable seating',
    amenities: ['Wi-Fi ready', 'Shared kitchen', 'Near transport'],
  },
  {
    id: 'manila-private-suite',
    title: 'Private suite in a heritage home',
    location: 'Malate, Manila',
    city: 'Manila',
    monthlyRent: 14500,
    category: 'Private room',
    bedrooms: 1,
    bathrooms: 1,
    image:
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    imageAlt: 'Tastefully furnished private suite with a small lounge area',
    amenities: ['Furnished', 'Air conditioning', 'Laundry area'],
  },
]

export const formatPeso = (amount: number) =>
  `₱${amount.toLocaleString('en-PH')}`
