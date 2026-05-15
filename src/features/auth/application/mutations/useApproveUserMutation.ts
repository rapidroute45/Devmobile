import { useMutation, useQueryClient } from "@tanstack/react-query";
import { authService } from "@/features/auth/infrastructure/auth.service";
import type { ApproveUserFormValues } from "@/features/auth/domain/schemas/approveUser.schema";
import { authQueryKeys } from "@/features/auth/application/queries/queryKeys";

export function useApproveUserMutation() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: ApproveUserFormValues) => authService.approveUser(values),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: authQueryKeys.pendingUsers });
    },
  });
}
