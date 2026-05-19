export type Warehouse = {
  id: string;
  warehouseName: string;
  city: string;
  state: string;
};

export type CreateWarehousePayload = {
  warehouseName: string;
  city: string;
  state: string;
};
