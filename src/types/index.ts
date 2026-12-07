// Type definitions for the application

export type CarCategory = "luxury" | "suv" | "mpv";
export type TransmissionType = "Manual" | "Automatic";
export type FuelType = "Bensin" | "Diesel" | "Electric" | "Hybrid";

export interface Car {
  id: number;
  name: string;
  category: CarCategory;
  price: number;
  seats: number;
  transmission: TransmissionType;
  fuel: FuelType;
  power: string;
  acceleration: string;
  type: string;
  features: string[];
  image: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Feature {
  icon: React.ReactNode;
  title: string;
  desc: string;
}

export interface Testimonial {
  name: string;
  role: string;
  rating: number;
  text: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
}
