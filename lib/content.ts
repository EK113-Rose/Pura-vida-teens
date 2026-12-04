// Reads our categories and teens from content/teens.json.
// To add a teen or change a price, edit that JSON file, not the pages.
import data from "@/content/teens.json";

export type BackgroundName = "beach" | "forest";

export type Category = {
  id: string;
  name: string;
  price: string;
  about: string;
  icon: string;
  background: BackgroundName;
};

export type Teen = {
  id: string;
  name: string; // first name only!
  bio: string;
  categories: string[];
};

export const categories = data.categories as Category[];
export const teens = data.teens as Teen[];

export function getCategory(id: string): Category | undefined {
  return categories.find((c) => c.id === id);
}

export function getTeen(id: string): Teen | undefined {
  return teens.find((t) => t.id === id);
}

export function teensFor(categoryId: string): Teen[] {
  return teens.filter((t) => t.categories.includes(categoryId));
}
