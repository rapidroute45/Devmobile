import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { warehouseService } from "@/features/schedules/infrastructure/warehouse.service";
import { warehouseQueryKeys } from "./queryKeys";

export function useWarehousesQuery(enabled = true) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  return useQuery({
    queryKey: warehouseQueryKeys.list(),
    queryFn: () => warehouseService.getWarehouses(),
    enabled: enabled && isAuthenticated,
  });
}
