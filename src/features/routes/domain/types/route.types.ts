export type VehicleType = "bike" | "car" | "van" | "truck";

export const vehicleTypes: VehicleType[] = ["bike", "car", "van", "truck"];

export type Route = {
  id: string;
  routeNumber: string;
  routeName: string;
  arrivalTime: string;
  departureTime: string;
  vehicleType: VehicleType;
};

export type RoutesPagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

export type RoutesListResult = {
  routes: Route[];
  pagination: RoutesPagination;
};

export type GetRoutesParams = {
  page?: number;
  limit?: number;
  routeNumber?: string;
  routeName?: string;
};

export type CreateRoutePayload = {
  routeNumber: string;
  routeName: string;
  arrivalTime: string;
  departureTime: string;
  vehicleType: VehicleType;
};

export type UpdateRoutePayload = Partial<CreateRoutePayload>;
