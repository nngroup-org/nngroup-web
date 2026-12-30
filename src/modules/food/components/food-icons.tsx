import type { SponsorshipItem } from "@/lib/madinah-catalog";

export type FoodFilterKey =
  | "All"
  | "Biryani"
  | "Chicken"
  | "Beef"
  | "Mutton"
  | "Tea"
  | "Dates";

export interface CategoryTileConfig {
  id: FoodFilterKey;
  label: string;
  image: string;
}

export const CATEGORY_TILES: CategoryTileConfig[] = [
  {
    id: "All",
    label: "All Menu",
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Biryani",
    label: "Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Chicken",
    label: "Chicken",
    image:
      "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Beef",
    label: "Beef",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Mutton",
    label: "Mutton",
    image:
      "https://images.unsplash.com/photo-1642821373181-696a54913e93?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Tea",
    label: "Tea & Chai",
    image:
      "https://images.unsplash.com/photo-1571934811356-5cc061b6821f?auto=format&fit=crop&w=300&q=80",
  },
  {
    id: "Dates",
    label: "Ajwa Dates",
    image:
      "https://images.unsplash.com/photo-1596591606975-97ee5cef3a1e?auto=format&fit=crop&w=300&q=80",
  },
];

/**
 * Correctly determines the unit label for any food/beverage item.
 * Checks meal/biryani/food BEFORE water/tea so "Chicken Biryani + Water" always shows "/ meal".
 */
export function getUnitLabel(item: SponsorshipItem): string {
  const n = item.name.toLowerCase();
  if (
    n.includes("biryani") ||
    n.includes("meal") ||
    n.includes("chicken") ||
    n.includes("beef") ||
    n.includes("mutton")
  ) {
    return "/ meal";
  }
  if (n.includes("day") || n.includes("full-day") || n.includes("complete food")) {
    return "/ day";
  }
  if (n.includes("date") || n.includes("ajwa")) {
    return "/ box";
  }
  if (
    n.includes("tea") ||
    n.includes("chai") ||
    n.includes("juice") ||
    n.includes("lime") ||
    n.includes("water")
  ) {
    return "/ cup";
  }
  return "/ meal";
}

export function getDefaultAddQty(): number {
  return 1;
}

export function matchesFoodCategory(
  item: SponsorshipItem,
  filter: FoodFilterKey
): boolean {
  if (filter === "All") return true;
  const hay = `${item.name} ${item.subtitle} ${item.category}`.toLowerCase();
  switch (filter) {
    case "Biryani":
      return hay.includes("biryani") || item.category === "Biryani Meals";
    case "Chicken":
      return hay.includes("chicken");
    case "Beef":
      return hay.includes("beef");
    case "Mutton":
      return hay.includes("mutton") || hay.includes("lamb");
    case "Tea":
      return (
        hay.includes("tea") ||
        hay.includes("chai") ||
        hay.includes("lime") ||
        item.category === "Beverages & Tea"
      );
    case "Dates":
      return (
        hay.includes("date") ||
        hay.includes("ajwa") ||
        hay.includes("complete food") ||
        item.category === "Dates & Full-Day"
      );
    default:
      return true;
  }
}
