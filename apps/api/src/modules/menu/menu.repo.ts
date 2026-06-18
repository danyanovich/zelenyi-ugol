import type { MenuItem, MenuResponse } from "@ovoshi/shared";
import { query } from "@/db/client";

type MenuItemRow = {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  currency: "RUB";
  image_url: string;
  is_available: boolean;
  prep_time_minutes: number;
  sort_order: number;
};

type MenuOptionRow = {
  id: string;
  menu_item_id: string;
  name: string;
  type: "addon";
  price_delta: number;
  is_available: boolean;
  sort_order: number;
};

export const getMenuFromDb = async (): Promise<MenuResponse> => {
  const [{ rows: itemRows }, { rows: optionRows }] = await Promise.all([
    query<MenuItemRow>("SELECT * FROM menu_items ORDER BY sort_order ASC"),
    query<MenuOptionRow>("SELECT * FROM menu_options ORDER BY sort_order ASC")
  ]);

  const items: MenuItem[] = itemRows.map((row: MenuItemRow) => ({
    id: row.id,
    slug: row.slug,
    name: row.name,
    description: row.description,
    price: row.price,
    currency: row.currency,
    imageUrl: row.image_url,
    isAvailable: row.is_available,
    prepTimeMinutes: row.prep_time_minutes,
    sortOrder: row.sort_order,
    options: optionRows
      .filter((option: MenuOptionRow) => option.menu_item_id === row.id)
      .map((option: MenuOptionRow) => ({
        id: option.id,
        name: option.name,
        type: option.type,
        priceDelta: option.price_delta,
        isAvailable: option.is_available
      }))
  }));

  return {
    updatedAt: new Date().toISOString(),
    items
  };
};
