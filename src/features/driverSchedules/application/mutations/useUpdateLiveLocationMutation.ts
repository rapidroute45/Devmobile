import { useMutation } from "@tanstack/react-query";
import { driverScheduleService } from "../../infrastructure/driverSchedule.service";
import type { UpdateDriverLocationPayload } from "../../domain/types/driverSchedule.types";

type Variables = {
  scheduleId: string;
  payload: UpdateDriverLocationPayload;
};

/**
 * Lightweight mutation used by the interval pinger; we deliberately skip
 * cache writes to keep traffic minimal. Errors bubble up to the caller so the
 * tracking screen can surface them without freezing the UI.
 */
export function useUpdateLiveLocationMutation() {
  return useMutation<void, unknown, Variables>({
    mutationFn: ({ scheduleId, payload }) =>
      driverScheduleService.updateLiveLocation(scheduleId, payload),
  });
}
