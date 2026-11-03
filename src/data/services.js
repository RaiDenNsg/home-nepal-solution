// Centralized service catalog for Home Nepal Solution
import {
  Building2, Square, Home, Settings, CloudRain,
  Hammer, Layers, DoorOpen, PaintBucket, ChefHat,
  Grid3x3, Droplets, Zap, Wrench, Shield, Sparkles
} from "lucide-react";

export const serviceCategories = [
  {
    id: "structural",
    icon: Building2,
    emoji: "🏢",
    title: "Structural & Construction",
    short: "Strong foundations and durable structures built to last.",
    color: "primary",
    pricing: "Lightweight Structure from NPR 1,800/sq.ft\nI-Beam Steel Structure from NPR 3,400/sq.ft",
    services: [
      { name: "I-Beam Structures", desc: "High-strength steel I-beam fabrication and installation.", icon: Hammer },
      { name: "RCC Frame Structure", desc: "Reinforced concrete frame construction for multi-storey builds.", icon: Layers },
      { name: "Lightweight Structures", desc: "Modular and prefabricated lightweight building solutions.", icon: Building2 },
      { name: "Renovations and Remodeling", desc: "Complete renovation and remodeling for homes and commercial spaces.", icon: CloudRain },
      { name: "UPVC Roofing", desc: "Weather-resistant UPVC roofing systems.", icon: CloudRain },
    ],
  },
  {
    id: "windows",
    icon: Square,
    emoji: "🪟",
    title: "Windows, Doors & Glass",
    short: "Premium fenestration with energy-efficient materials.",
    color: "secondary",
    pricing: "UPVC Windows from NPR 8,000/window\nGlass partitions from NPR 1,500/sq.ft",
    services: [
      { name: "UPVC Windows & Doors", desc: "Thermal-insulated UPVC frames in custom sizes.", icon: Square },
      { name: "Aluminum Windows & Doors", desc: "Sleek aluminum systems for modern homes.", icon: DoorOpen },
      { name: "Toughened Glass", desc: "Safety glass for railings, doors, and partitions.", icon: Sparkles },
    ],
  },
  {
    id: "interior",
    icon: Home,
    emoji: "🏠",
    title: "Interior & Finishing",
    short: "End-to-end interior design and premium finishing.",
    color: "accent",
    pricing: "False ceiling from NPR 100/sq.ft\nTiles & flooring from NPR 250/sq.ft\nPainting from NPR 45/sq.ft",
    services: [
      { name: "2D & 3D Interior Design", desc: "Photorealistic 3D visualizations before we build.", icon: PaintBucket },
      { name: "Modular Kitchen", desc: "Custom modular kitchens with clever storage.", icon: ChefHat },
      { name: "Tiles & Flooring", desc: "Tile, marble, vinyl, and laminate flooring.", icon: Grid3x3 },
      { name: "Epoxy Flooring", desc: "Seamless industrial-grade epoxy floor finishing.", icon: Droplets },
    ],
  },
  {
    id: "essential",
    icon: Settings,
    emoji: "⚙️",
    title: "Essential Services",
    short: "Reliable electrical and plumbing by certified pros.",
    color: "primary",
    pricing: "Plumbing from NPR 500/point\nElectrical from NPR 1,500/point",
    services: [
      { name: "Electrical Works", desc: "Full-house wiring and panel installations.", icon: Zap },
      { name: "Plumbing Services", desc: "Pipe fitting, water systems, and bathroom plumbing.", icon: Wrench },
    ],
  },
  {
    id: "roofing",
    icon: CloudRain,
    emoji: "🌤️",
    title: "Roofing & Waterproofing",
    short: "Keep your home dry with expert sealing solutions.",
    color: "secondary",
    pricing: "From NPR 500/sq.ft",
    services: [
      { name: "Polycarbonate Roofing", desc: "Lightweight, UV-resistant polycarbonate sheets.", icon: CloudRain },
      { name: "Waterproofing & Seepage", desc: "Long-lasting waterproof coatings and seepage repair.", icon: Shield },
      { name: "Toughened Glass", desc: "High-strength toughened glass installation for doors, windows, and partitions.", icon: Sparkles },
    ],
  },
];

export const getCategoryById = (id) => serviceCategories.find((c) => c.id === id);
