import { z } from "zod";

export const warehouseFormSchema = z.object({
  warehouseName: z.string().min(1, "Warehouse name is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
});

export type WarehouseFormValues = z.infer<typeof warehouseFormSchema>;
