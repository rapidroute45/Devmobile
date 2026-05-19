import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateWarehousePayload } from "@/features/schedules/domain/types/warehouse.types";
import { warehouseService } from "@/features/schedules/infrastructure/warehouse.service";
import { warehouseQueryKeys } from "../queries/queryKeys";

export function useCreateWarehouseMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateWarehousePayload) => warehouseService.createWarehouse(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: warehouseQueryKeys.list() });
    },
  });
}
