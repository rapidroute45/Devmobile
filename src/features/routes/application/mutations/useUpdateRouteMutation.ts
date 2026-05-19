import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdateRoutePayload } from "@/features/routes/domain/types/route.types";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { routeQueryKeys } from "../queries/queryKeys";

export function useUpdateRouteMutation(routeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateRoutePayload) => routeService.updateRoute(routeId, payload),
    onSuccess: async (route) => {
      await queryClient.invalidateQueries({ queryKey: routeQueryKeys.lists() });
      queryClient.setQueryData(routeQueryKeys.detail(routeId), route);
    },
  });
}
