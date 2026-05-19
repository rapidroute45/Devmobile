import { useMutation, useQueryClient } from "@tanstack/react-query";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import type { DriverSchedule } from "../../domain/types/driverSchedule.types";
import { driverScheduleQueryKeys } from "../queries/queryKeys";

export function useCompleteRouteMutation() {
  const queryClient = useQueryClient();

  return useMutation<DriverSchedule, unknown, string>({
    mutationFn: (scheduleId) => driverScheduleService.completeRoute(scheduleId),
    onSuccess: async (schedule) => {
      queryClient.setQueryData(driverScheduleQueryKeys.detail(schedule.id), schedule);
      await queryClient.invalidateQueries({ queryKey: driverScheduleQueryKeys.lists() });
    },
  });
}
