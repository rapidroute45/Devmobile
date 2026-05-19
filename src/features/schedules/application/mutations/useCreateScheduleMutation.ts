import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { CreateSchedulePayload } from "@/features/schedules/domain/types/schedule.types";
import { scheduleService } from "@/features/schedules/infrastructure/schedule.service";
import { scheduleQueryKeys } from "../queries/queryKeys";

export function useCreateScheduleMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateSchedulePayload) => scheduleService.createSchedule(payload),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: scheduleQueryKeys.lists() });
    },
  });
}
