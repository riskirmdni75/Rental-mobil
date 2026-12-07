import { Car, Category, ContactInfo } from "@/types";

// Car data - centralized and type-safe
export const CARS: Car[] = [
  {
    id: 1,
    name: "BMW 3 Series",
    category: "luxury",
    price: 1200000,
    seats: 5,
    transmission: "Automatic",
    fuel: "Bensin",
    power: "184 HP",
    acceleration: "7.1s",
    type: "Sedan",
    features: ["Leather Seats", "Sunroof", "GPS Navigation"],
    image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&h=600&fit=crop",
  },
  {
    id: 2,
    name: "Mercedes-Benz C-Class",
    category: "luxury",
    price: 1500000,
    seats: 5,
    transmission: "Automatic",
    fuel: "Bensin",
    power: "204 HP",
    acceleration: "6.9s",
    type: "Sedan",
    features: ["Panoramic Roof", "Premium Sound", "LED Headlights"],
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&h=600&fit=crop",
  },
  {
    id: 3,
    name: "Toyota Fortuner",
    category: "suv",
    price: 800000,
    seats: 7,
    transmission: "Automatic",
    fuel: "Diesel",
    power: "204 HP",
    acceleration: "10.0s",
    type: "SUV",
    features: ["4WD", "Hill Assist", "Rear Camera"],
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&h=600&fit=crop",
  },
  {
    id: 4,
    name: "Honda CR-V",
    category: "suv",
    price: 700000,
    seats: 7,
    transmission: "Automatic",
    fuel: "Bensin",
    power: "190 HP",
    acceleration: "9.4s",
    type: "SUV",
    features: ["Power Tailgate", "Honda Sensing", "Wireless Charging"],
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&h=600&fit=crop",
  },
  {
    id: 5,
    name: "Toyota Alphard",
    category: "mpv",
    price: 1800000,
    seats: 7,
    transmission: "Automatic",
    fuel: "Bensin",
    power: "301 HP",
    acceleration: "8.5s",
    type: "MPV",
    features: ["Captain Seats", "JBL Sound", "Power Sliding Doors"],
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&h=600&fit=crop",
  },
  {
    id: 6,
    name: "Hyundai Staria",
    category: "mpv",
    price: 900000,
    seats: 9,
    transmission: "Automatic",
    fuel: "Diesel",
    power: "177 HP",
    acceleration: "11.5s",
    type: "MPV",
    features: ["Spacious Interior", "Smart Cruise", "Multi-zone AC"],
    image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=800&h=600&fit=crop",
  },
] as const;

// Categories for filtering
export const CATEGORIES: Category[] = [
  { id: "all", name: "All Vehicles" },
  { id: "luxury", name: "Luxury" },
  { id: "suv", name: "SUV" },
  { id: "mpv", name: "MPV" },
] as const;

// Contact information
export const CONTACT_INFO: ContactInfo = {
  phone: "+62 812-3456-7890",
  email: "info@rentalmobil.com",
  address: "Jakarta, Indonesia",
} as const;

// Site configuration
export const SITE_CONFIG = {
  name: "RentalMobil",
  tagline: "SHEER DRIVING PLEASURE",
  description: "Experience the ultimate in automotive excellence with our curated collection of premium vehicles",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
} as const;

// Social media links
export const SOCIAL_LINKS = {
  facebook: "#",
  instagram: "#",
  twitter: "#",
  youtube: "#",
} as const;

// Statistics
export const STATS = {
  vehicles: "500+",
  clients: "10K+",
  locations: "50+",
} as const;
