import type { IconType } from "react-icons";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: IconType;
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export interface Stat {
  id: string;
  value: string;
  label: string;
}

export interface WhyChooseItem {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  icon: IconType;
}

export type ServiceOption =
  | "Lawn Care"
  | "Garden Design"
  | "Hardscaping"
  | "Irrigation"
  | "Seasonal Cleanup"
  | "Outdoor Lighting"
  | "Other";

export interface ContactFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  service: ServiceOption | "";
  message: string;
}
