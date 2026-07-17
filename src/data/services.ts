import { FaSeedling, FaFaucet, FaBroom, FaLightbulb } from "react-icons/fa6";
import { GiStonePath, GiGrass } from "react-icons/gi";
import type { Service } from "../types";

export const services: Service[] = [
  {
    id: "lawn-care",
    title: "Lawn Care",
    description:
      "Mowing, fertilization, and weed control programs tailored to your grass type and climate for a consistently lush, healthy lawn.",
    icon: GiGrass,
    image:
      "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Freshly mowed green lawn with clean striping in a residential backyard",
  },
  {
    id: "garden-design",
    title: "Garden Design",
    description:
      "Custom planting plans and seasonal color that turn your yard into a curated, low-maintenance garden you'll love year-round.",
    icon: FaSeedling,
    image:
      "https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Professionally designed garden bed with layered flowers and shrubs",
  },
  {
    id: "hardscaping",
    title: "Hardscaping",
    description:
      "Patios, walkways, retaining walls, and fire features built with premium materials to extend your living space outdoors.",
    icon: GiStonePath,
    image:
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Stone paver patio with built-in seating wall in a backyard",
  },
  {
    id: "irrigation",
    title: "Irrigation",
    description:
      "Smart sprinkler systems designed and installed to save water while keeping every corner of your landscape properly hydrated.",
    icon: FaFaucet,
    image:
      "https://images.unsplash.com/photo-1620200423727-8127f75d7f53?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Irrigation sprinkler watering a green lawn",
  },
  {
    id: "seasonal-cleanup",
    title: "Seasonal Cleanup",
    description:
      "Spring and fall cleanups covering leaf removal, bed edging, and pruning so your property looks its best every season.",
    icon: FaBroom,
    image:
      "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Landscaper raking fall leaves in a tidy front yard",
  },
  {
    id: "outdoor-lighting",
    title: "Outdoor Lighting",
    description:
      "Energy-efficient landscape lighting that highlights your home's architecture and keeps pathways safe after dark.",
    icon: FaLightbulb,
    image:
      "https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&w=1200&q=80",
    imageAlt: "Warm outdoor landscape lighting illuminating a garden path at dusk",
  },
];
