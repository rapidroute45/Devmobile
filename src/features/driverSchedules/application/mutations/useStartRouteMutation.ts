import { useMutation, useQueryClient } from "@tanstack/react-query";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import type {
  DriverSchedule,
  StartRoutePayload,
} from "../../domain/types/driverSchedule.types";
import { driverScheduleQueryKeys } from "../queries/queryKeys";

type Variables = {
  scheduleId: string;
  payload: StartRoutePayload;
};

export function useStartRouteMutation() {
  const queryClient = useQueryClient();

  return useMutation<DriverSchedule, unknown, Variables>({
    mutationFn: ({ scheduleId, payload }) =>
      driverScheduleService.startRoute(scheduleId, payload),
    onSuccess: async (schedule) => {
      queryClient.setQueryData(driverScheduleQueryKeys.detail(schedule.id), schedule);
      await queryClient.invalidateQueries({ queryKey: driverScheduleQueryKeys.lists() });
    },
  });
}
