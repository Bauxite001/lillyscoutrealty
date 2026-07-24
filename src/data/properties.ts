export type PropertyType = 'land' | 'house' | 'rental'
export type PropertyStatus = 'available' | 'reserved' | 'sold-out'

export interface Property {
  id: string
  title: string
  type: PropertyType
  location: string
  price: number
  size: string
  status: PropertyStatus
  image: string
  titleType?: string
  surveyStatus?: string
  roadAccess?: string
  amenities?: string[]
  description: string
  paymentPlan?: { deposit: number; months: number; monthly: number }
  discount?: number
  specs?: Record<string, string>
}

export const PROPERTIES: Property[] = [
  {
    id: 'p1',
    title: 'Premium Land — Lokogoma District',
    type: 'land',
    location: 'Lokogoma, Abuja',
    price: 15000000,
    size: '250sqm',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1783260606355-753ae29e557f?w=800&h=600&fit=crop&auto=format',
    titleType: 'C of O',
    surveyStatus: 'Registered',
    roadAccess: 'Tarred Road',
    description: 'A prime 250sqm plot in the heart of Lokogoma with a verified Certificate of Occupancy. Surrounded by developing estates, tarred roads, and full government documentation.',
    paymentPlan: { deposit: 5000000, months: 12, monthly: 833333 },
    discount: 15,
    specs: { 'Title Type': 'C of O', 'Survey Status': 'Registered Survey', 'Road Access': 'Tarred Road', 'Utilities': 'Water & Electricity', 'Fence': 'Not Fenced' },
  },
  {
    id: 'p2',
    title: 'Executive Duplex — Apo District',
    type: 'house',
    location: 'Apo, Abuja',
    price: 85000000,
    size: '4-Bed Duplex',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop&auto=format',
    amenities: ['4 Bedrooms', '4 Bathrooms', 'BQ', 'Parking', 'POP Ceiling', 'Fitted Kitchen', 'Security Post'],
    description: 'A stunning 4-bedroom duplex in the serene Apo district, finished to international standards. Features fitted kitchen, tiled compound, BQ, and proximity to major roads.',
    paymentPlan: { deposit: 25000000, months: 18, monthly: 3333333 },
    discount: 20,
    specs: { 'Type': '4-Bed Duplex', 'Floor': '2-Storey', 'BQ': 'Yes', 'Title': 'C of O', 'State': 'Shell Stage' },
  },
  {
    id: 'p3',
    title: 'Choice Land — Karsana Estate',
    type: 'land',
    location: 'Karsana, Abuja',
    price: 26000000,
    size: '450sqm',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1577900190299-7316c32fe85f?w=800&h=600&fit=crop&auto=format',
    titleType: 'Deed of Assignment',
    surveyStatus: 'Registered',
    roadAccess: 'Stone Base Road',
    description: 'Spacious 450sqm plot in Karsana with clear title documentation. Surrounded by built houses with easy access to the Kubwa Expressway.',
    paymentPlan: { deposit: 8000000, months: 12, monthly: 1500000 },
    discount: 10,
    specs: { 'Title Type': 'Deed of Assignment', 'Survey Status': 'Registered', 'Road Access': 'Stone Base', 'Perimeter Fence': 'No' },
  },
  {
    id: 'p4',
    title: 'Modern Terrace — Lokogoma Phase 3',
    type: 'house',
    location: 'Lokogoma, Abuja',
    price: 55000000,
    size: '3-Bed Terrace',
    status: 'reserved',
    image: 'https://images.unsplash.com/photo-1721815693498-cc28507c0ba2?w=800&h=600&fit=crop&auto=format',
    amenities: ['3 Bedrooms', '3 Bathrooms', 'Open Plan Kitchen', 'Parking', 'POP Ceiling', 'Security Post'],
    description: 'Contemporary 3-bedroom terrace in Phase 3 Lokogoma. Open plan living with high ceilings, fitted wardrobes, and gated estate environment.',
    discount: 25,
    specs: { 'Type': '3-Bed Terrace', 'Estate': 'Gated', 'Floor': '2-Storey', 'Title': 'C of O' },
  },
  {
    id: 'p5',
    title: 'Innovation City Plot — Apo',
    type: 'land',
    location: 'Apo, Abuja',
    price: 30000000,
    size: '250sqm',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1783260606348-bb2deaa215a3?w=800&h=600&fit=crop&auto=format',
    titleType: 'C of O',
    surveyStatus: 'Registered',
    roadAccess: 'Tarred Road',
    description: 'Premium estate plot in the highly sought-after Innovation City, Apo. Fully tarred roads, underground drainage, estate perimeter fence.',
    paymentPlan: { deposit: 10000000, months: 12, monthly: 1666667 },
    discount: 20,
    specs: { 'Title': 'C of O', 'Estate': 'Innovation City', 'Road Access': 'Tarred', 'Drainage': 'Underground' },
  },
  {
    id: 'p6',
    title: 'Luxury Bungalow — Guzape District',
    type: 'house',
    location: 'Guzape, Abuja',
    price: 120000000,
    size: '5-Bed Bungalow',
    status: 'available',
    image: 'https://images.unsplash.com/photo-1745725427804-4d94df0c5eb7?w=800&h=600&fit=crop&auto=format',
    amenities: ['5 Bedrooms', '5 Bathrooms', 'BQ', 'Swimming Pool', 'Smart Home', 'Generator House', 'Parking for 4'],
    description: 'A lavish 5-bedroom bungalow in the prestigious Guzape Hills. Features a private pool, smart home integration, Italian tiles, and a fully-equipped BQ.',
    discount: 30,
    specs: { 'Type': '5-Bed Bungalow', 'Pool': 'Private Pool', 'Smart Home': 'Yes', 'Title': 'C of O' },
  },
]

export const formatPrice = (amount: number): string => {
  if (amount >= 1000000) return `₦${(amount / 1000000).toFixed(0)}M`
  return `₦${amount.toLocaleString('en-NG')}`
}

export const formatFullPrice = (amount: number): string =>
  `₦${amount.toLocaleString('en-NG')}`
