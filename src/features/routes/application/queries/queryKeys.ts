import type { GetRoutesParams } from "@/features/routes/domain/types/route.types";

export const routeQueryKeys = {
  all: ["routes"] as const,
  lists: () => [...routeQueryKeys.all, "list"] as const,
  list: (filters: Pick<GetRoutesParams, "routeNumber" | "routeName" | "limit">) =>
    [...routeQueryKeys.lists(), filters] as const,
  details: () => [...routeQueryKeys.all, "detail"] as const,
  detail: (id: string) => [...routeQueryKeys.details(), id] as const,
};
