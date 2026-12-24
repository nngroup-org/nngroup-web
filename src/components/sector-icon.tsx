import { Briefcase, Building2, Coffee, HardHat, Plane, ShoppingCart } from "lucide-react";
import type { Sector } from "@/types/cms";

export function SectorIcon({
  icon,
  className = "h-5 w-5",
}: {
  icon: Sector["icon"];
  className?: string;
}) {
  switch (icon) {
    case "briefcase":
      return <Briefcase className={className} />;
    case "plane":
      return <Plane className={className} />;
    case "shopping-cart":
      return <ShoppingCart className={className} />;
    case "coffee":
      return <Coffee className={className} />;
    case "hardhat":
      return <HardHat className={className} />;
    case "building":
    default:
      return <Building2 className={className} />;
  }
}
