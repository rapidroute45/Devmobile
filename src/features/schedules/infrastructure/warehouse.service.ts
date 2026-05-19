import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import type { CreateWarehousePayload, Warehouse } from "../domain/types/warehouse.types";
import { mapWarehousePayload, mapWarehousesPayload } from "./warehouse.mapper";

export const warehouseService = {
  async getWarehouses(): Promise<Warehouse[]> {
    const { data } = await api.get(apiEndpoints.warehouses);
    return mapWarehousesPayload(data);
  },

  async createWarehouse(payload: CreateWarehousePayload): Promise<Warehouse> {
    const { data } = await api.post(apiEndpoints.warehouses, payload);
    return mapWarehousePayload(data);
  },
};
