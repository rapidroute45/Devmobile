import { useMutation, useQueryClient } from "@tanstack/react-query";
import { homeService } from "@/features/home/infrastructure/home.service";
import { homeQueryKeys } from "../queries/queryKeys";

export function useStartRouteMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (routeId: string) => homeService.startRoute(routeId),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: homeQueryKeys.todayRoutes() });
    },
  });
}
