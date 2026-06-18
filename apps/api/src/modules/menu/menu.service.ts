import type { MenuResponse } from "@ovoshi/shared";
import { getMenuFromDb } from "@/modules/menu/menu.repo";

export const getMenu = async (): Promise<MenuResponse> => getMenuFromDb();
