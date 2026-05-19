import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateRoutePayload } from "@/features/routes/domain/types/route.types";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { routeQueryKeys } from "../queries/queryKeys";

export function useCreateRouteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateRoutePayload) => routeService.createRoute(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: routeQueryKeys.lists() });
    },
  });
}
