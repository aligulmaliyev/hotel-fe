import type { AvailabilityKey } from "@/models/room";
import { Bath, Car, Coffee, Tv, Wifi } from "lucide-react";

export const availabilityColors: Record<AvailabilityKey, string> = {
  available: "bg-green-100 text-green-800",
  occupied: "bg-red-100 text-red-800",
  maintenance: "bg-yellow-100 text-yellow-800",
  reserved: "bg-[#DFF5E7] text-[#4EA36C]",
  cleaning: "bg-red-100 text-red-800",
} as const;

export const availabilityOptions = [
  { value: "available", label: "Boş" },
  { value: "occupied", label: "Dolu" },
  { value: "maintenance", label: "Təmir" },
  { value: "cleaning", label: "Təmizlənir" },
  { value: "reserved", label: "Rezerv" },
] as const;

export const availableAmenities = [
  { id: "wifi", name: "WiFi", icon: Wifi },
  { id: "tv", name: "TV", icon: Tv },
  { id: "minibar", name: "Minibar", icon: Coffee },
  { id: "balcony", name: "Balkon", icon: Bath },
  { id: "jacuzzi", name: "Jacuzzi", icon: Bath },
  { id: "kitchen", name: "Mətbəx", icon: Coffee },
  { id: "parking", name: "Parkinq", icon: Car },
] as const;

export const roomTypes = [
  "Standard",
  "Deluxe",
  "Suite",
  "Presidential",
] as const;
