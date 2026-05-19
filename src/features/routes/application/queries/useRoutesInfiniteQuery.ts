import { useInfiniteQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { routeService } from "@/features/routes/infrastructure/route.service";
import { routeQueryKeys } from "./queryKeys";

type UseRoutesInfiniteQueryParams = {
  routeNumber?: string;
  routeName?: string;
  limit?: number;
  enabled?: boolean;
};

export function useRoutesInfiniteQuery({
  routeNumber,
  routeName,
  limit = 20,
  enabled = true,
}: UseRoutesInfiniteQueryParams = {}) {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const filters = { routeNumber, routeName, limit };

  return useInfiniteQuery({
    queryKey: routeQueryKeys.list(filters),
    enabled: enabled && isAuthenticated,
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      routeService.getRoutes({
        page: pageParam,
        limit,
        routeNumber,
        routeName,
      }),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}
