import { useInfiniteQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/features/auth/application/store/authStore";
import { isDriverRole } from "@/features/auth/domain/models/user.model";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import type {
  DriverResponseStatus,
  RouteExecutionStatus,
} from "../../domain/types/driverSchedule.types";
import { driverScheduleQueryKeys } from "./queryKeys";

export type UseDriverSchedulesInfiniteQueryParams = {
  date?: string;
  driverResponseStatus?: DriverResponseStatus;
  routeExecutionStatus?: RouteExecutionStatus;
  limit?: number;
  enabled?: boolean;
};

export function useDriverSchedulesInfiniteQuery({
  date,
  driverResponseStatus,
  routeExecutionStatus,
  limit = 20,
  enabled = true,
}: UseDriverSchedulesInfiniteQueryParams = {}) {
  const role = useAuthStore((s) => s.user?.role);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);

  const filters = { date, driverResponseStatus, routeExecutionStatus, limit };

  return useInfiniteQuery({
    queryKey: driverScheduleQueryKeys.list(filters),
    enabled: enabled && isAuthenticated && isDriverRole(role),
    initialPageParam: 1,
    queryFn: ({ pageParam }) =>
      driverScheduleService.getDriverSchedules({
        page: pageParam,
        limit,
        date,
        driverResponseStatus,
        routeExecutionStatus,
      }),
    getNextPageParam: (lastPage) => {
      const { page, totalPages } = lastPage.pagination;
      return page < totalPages ? page + 1 : undefined;
    },
  });
}
