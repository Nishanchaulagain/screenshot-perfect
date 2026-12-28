/**
 * The menu. Add only items and prices the café has confirmed.
 * A category with no items shows an "ask us on WhatsApp" note instead of invented dishes.
 */
export type MenuItem = {
  name: string;
  /** Price as shown to guests, for example "Rs. 180". */
  price: string;
  description?: string;
  /** Set only for items the café itself calls popular or featured. */
  featured?: boolean;
};

export type MenuCategory = { id: string; name: string; items: MenuItem[] };

export const menuCategories: MenuCategory[] = [
  { id: "tea-coffee", name: "Tea & Coffee", items: [] },
  { id: "snacks", name: "Snacks", items: [] },
  { id: "momo", name: "Momo", items: [] },
  { id: "main-course", name: "Main Course", items: [] },
  { id: "noodles-thukpa", name: "Noodles & Thukpa", items: [] },
  { id: "drinks", name: "Drinks", items: [] },
  { id: "bar", name: "Bar", items: [] },
];
