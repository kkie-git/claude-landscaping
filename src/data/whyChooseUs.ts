import { FaCertificate, FaShieldHalved, FaHouse, FaLeaf, FaAward } from "react-icons/fa6";
import type { WhyChooseItem } from "../types";

export const whyChooseUs: WhyChooseItem[] = [
  {
    id: "licensed",
    title: "Licensed",
    description: "Fully licensed landscape contractors held to state and local standards on every job.",
    icon: FaCertificate,
  },
  {
    id: "insured",
    title: "Insured",
    description: "Comprehensive liability and workers' comp coverage, so you're always protected.",
    icon: FaShieldHalved,
  },
  {
    id: "family-owned",
    title: "Family-Owned",
    description: "Locally owned and operated since 2008, with a name and reputation on the line.",
    icon: FaHouse,
  },
  {
    id: "eco-friendly",
    title: "Eco-Friendly",
    description: "Organic-first treatments and water-wise designs that are kind to your family and the planet.",
    icon: FaLeaf,
  },
  {
    id: "warranty",
    title: "Warranty",
    description: "Plant and workmanship warranties on installs, backed by a satisfaction guarantee.",
    icon: FaAward,
  },
];
