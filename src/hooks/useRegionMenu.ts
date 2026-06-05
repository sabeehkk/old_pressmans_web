import { useRegion } from "@/contexts/RegionContext";
import { menuCategories } from "@/data/menuData";
import { dubaiMenuCategories } from "@/data/menuDataDubai";

export const useRegionMenu = () => {
  const { region } = useRegion();
  return region === "dubai" ? dubaiMenuCategories : menuCategories;
};
