import { useMutation, useQueryClient } from "@tanstack/react-query";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import type {
  DriverResponseAction,
  DriverSchedule,
  DriverScheduleListResult,
} from "../../domain/types/driverSchedule.types";
import { driverScheduleQueryKeys } from "../queries/queryKeys";

type Variables = {
  scheduleId: string;
  response: DriverResponseAction;
};

type PagedData = {
  pages: DriverScheduleListResult[];
  pageParams: number[];
};

type RollbackContext = {
  detail?: DriverSchedule;
  lists: { key: readonly unknown[]; data: PagedData }[];
};

/**
 * Optimistically updates the driver's response status across all cached list
 * queries and the schedule detail, with full rollback on failure.
 */
export function useRespondToAssignmentMutation() {
  const queryClient = useQueryClient();

  return useMutation<DriverSchedule, unknown, Variables, RollbackContext>({
    mutationFn: ({ scheduleId, response }) =>
      driverScheduleService.respondToAssignment(scheduleId, response),
    onMutate: async ({ scheduleId, response }) => {
      await queryClient.cancelQueries({ queryKey: driverScheduleQueryKeys.all });

      const detailKey = driverScheduleQueryKeys.detail(scheduleId);
      const detail = queryClient.getQueryData<DriverSchedule>(detailKey);
      if (detail) {
        queryClient.setQueryData<DriverSchedule>(detailKey, {
          ...detail,
          driverResponseStatus: response,
        });
      }

      const lists: RollbackContext["lists"] = [];
      const cache = queryClient.getQueriesData<PagedData>({
        queryKey: driverScheduleQueryKeys.lists(),
      });
      for (const [key, data] of cache) {
        if (!data) continue;
        lists.push({ key, data });
        const nextPages = data.pages.map((page) => ({
          ...page,
          schedules: page.schedules.map((schedule) =>
            schedule.id === scheduleId
              ? { ...schedule, driverResponseStatus: response }
              : schedule
          ),
        }));
        queryClient.setQueryData<PagedData>(key, { ...data, pages: nextPages });
      }

      return { detail, lists };
    },
    onError: (_error, { scheduleId }, context) => {
      if (!context) return;
      if (context.detail) {
        queryClient.setQueryData(
          driverScheduleQueryKeys.detail(scheduleId),
          context.detail
        );
      }
      for (const { key, data } of context.lists) {
        queryClient.setQueryData(key, data);
      }
    },
    onSuccess: (schedule) => {
      queryClient.setQueryData(driverScheduleQueryKeys.detail(schedule.id), schedule);
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: driverScheduleQueryKeys.lists() });
    },
  });
}
