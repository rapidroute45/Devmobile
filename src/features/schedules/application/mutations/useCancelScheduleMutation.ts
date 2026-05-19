import { useMutation, useQueryClient } from "@tanstack/react-query";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "../queries/queryKeys";

export function useCancelScheduleMutation(scheduleId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => scheduleService.cancelSchedule(scheduleId),
    onSuccess: async (schedule) => {
      await queryClient.invalidateQueries({ queryKey: scheduleQueryKeys.lists() });
      queryClient.setQueryData(scheduleQueryKeys.detail(scheduleId), schedule);
    },
  });
}
