import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { UpdateSchedulePayload } from "@/features/schedules/domain/types/schedule.types";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "../queries/queryKeys";

export function useUpdateScheduleMutation(scheduleId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateSchedulePayload) =>
      scheduleService.updateSchedule(scheduleId, payload),
    onSuccess: async (schedule) => {
      await queryClient.invalidateQueries({ queryKey: scheduleQueryKeys.lists() });
      queryClient.setQueryData(scheduleQueryKeys.detail(scheduleId), schedule);
    },
  });
}
