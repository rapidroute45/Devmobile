import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import type {
  CreateRoutePayload,
  GetRoutesParams,
  Route,
  RoutesListResult,
  UpdateRoutePayload,
} from "../domain/types/route.types";
import { mapRoutePayload, mapRoutesListPayload } from "./route.mapper";

const defaultLimit = 20;

export const routeService = {
  async getRoutes(params: GetRoutesParams = {}): Promise<RoutesListResult> {
    const page = params.page ?? 1;
    const limit = Math.min(params.limit ?? defaultLimit, 100);

    const { data } = await api.get(apiEndpoints.routes, {
      params: {
        page,
        limit,
        ...(params.routeNumber?.trim() ? { routeNumber: params.routeNumber.trim() } : {}),
        ...(params.routeName?.trim() ? { routeName: params.routeName.trim() } : {}),
      },
    });

    return mapRoutesListPayload(data, page, limit);
  },

  async getRouteById(id: string): Promise<Route> {
    const { data } = await api.get(apiEndpoints.route(id));
    return mapRoutePayload(data);
  },

  async createRoute(payload: CreateRoutePayload): Promise<Route> {
    const { data } = await api.post(apiEndpoints.routes, payload);
    return mapRoutePayload(data);
  },

  async updateRoute(id: string, payload: UpdateRoutePayload): Promise<Route> {
    const { data } = await api.put(apiEndpoints.route(id), payload);
    return mapRoutePayload(data);
  },
};
