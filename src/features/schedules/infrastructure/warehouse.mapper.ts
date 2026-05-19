import type { Warehouse } from "../domain/types/warehouse.types";
import { isRecord, readString, unwrapPayload } from "./schedule.mapper.shared";

export function mapWarehousesPayload(payload: unknown): Warehouse[] {
  const body = unwrapPayload<unknown>(payload);
  const list = Array.isArray(body)
    ? body
    : isRecord(body) && Array.isArray(body.warehouses)
      ? body.warehouses
      : [];

  return list
    .filter(isRecord)
    .map((item) => {
      const id = readString(item, "id", "_id");
      const warehouseName = readString(item, "warehouseName", "warehouse_name", "name");
      const city = readString(item, "city");
      const state = readString(item, "state");
      if (!id || !warehouseName) return null;
      return { id, warehouseName, city, state } satisfies Warehouse;
    })
    .filter((item): item is Warehouse => item !== null);
}

export function mapWarehousePayload(payload: unknown): Warehouse {
  const body = unwrapPayload<unknown>(payload);
  const raw = isRecord(body) && isRecord(body.warehouse) ? body.warehouse : isRecord(body) ? body : null;
  if (!raw) throw new Error("Invalid warehouse response");

  const id = readString(raw, "id", "_id");
  const warehouseName = readString(raw, "warehouseName", "warehouse_name", "name");
  const city = readString(raw, "city");
  const state = readString(raw, "state");
  if (!id || !warehouseName) throw new Error("Invalid warehouse response");

  return { id, warehouseName, city, state };
}
