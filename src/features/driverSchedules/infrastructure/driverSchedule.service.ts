import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import {
  mapDriverSchedulePayload,
  mapDriverSchedulesPayload,
  mapLiveLocationPayload,
} from "./driverSchedule.mapper";
import type {
  DriverResponseAction,
  DriverSchedule,
  DriverScheduleListResult,
  GetDriverSchedulesParams,
  ScheduleLiveLocation,
  StartRoutePayload,
  UpdateDriverLocationPayload,
} from "../domain/types/driverSchedule.types";

const defaultLimit = 20;

type StartRouteFile = {
  uri: string;
  name: string;
  type: string;
};

function buildStartRouteFormData(payload: StartRoutePayload): FormData {
  const form = new FormData();
  form.append("latitude", String(payload.latitude));
  form.append("longitude", String(payload.longitude));
  if (payload.address) form.append("address", payload.address);
  if (payload.image) {
    const file: StartRouteFile = {
      uri: payload.image.uri,
      name: payload.image.fileName,
      type: payload.image.mimeType,
    };
    // React Native FormData accepts the { uri, name, type } shape that fetch's
    // multipart parser turns into a binary part.
    form.append("parkingLotImage", file as unknown as Blob);
  }
  return form;
}

export const driverScheduleService = {
  async getDriverSchedules(
    params: GetDriverSchedulesParams = {}
  ): Promise<DriverScheduleListResult> {
    const page = params.page ?? 1;
    const limit = Math.min(params.limit ?? defaultLimit, 100);

    const { data } = await api.get(apiEndpoints.driverSchedules, {
      params: {
        page,
        limit,
        ...(params.date ? { date: params.date } : {}),
        ...(params.driverResponseStatus
          ? { driverResponseStatus: params.driverResponseStatus }
          : {}),
        ...(params.routeExecutionStatus
          ? { routeExecutionStatus: params.routeExecutionStatus }
          : {}),
      },
    });

    return mapDriverSchedulesPayload(data, page, limit);
  },

  async respondToAssignment(
    scheduleId: string,
    response: DriverResponseAction
  ): Promise<DriverSchedule> {
    const { data } = await api.patch(apiEndpoints.driverScheduleRespond(scheduleId), {
      response,
    });
    return mapDriverSchedulePayload(data);
  },

  async startRoute(scheduleId: string, payload: StartRoutePayload): Promise<DriverSchedule> {
    const form = buildStartRouteFormData(payload);
    const { data } = await api.patch(apiEndpoints.driverScheduleStart(scheduleId), form, {
      headers: { "Content-Type": "multipart/form-data" },
      transformRequest: (value) => value,
    });
    return mapDriverSchedulePayload(data);
  },

  async updateLiveLocation(
    scheduleId: string,
    payload: UpdateDriverLocationPayload
  ): Promise<void> {
    await api.patch(apiEndpoints.driverScheduleLocation(scheduleId), {
      latitude: payload.latitude,
      longitude: payload.longitude,
    });
  },

  async completeRoute(scheduleId: string): Promise<DriverSchedule> {
    const { data } = await api.patch(apiEndpoints.driverScheduleComplete(scheduleId));
    return mapDriverSchedulePayload(data);
  },

  async getLiveLocation(scheduleId: string): Promise<ScheduleLiveLocation> {
    const { data } = await api.get(apiEndpoints.scheduleLiveLocation(scheduleId));
    return mapLiveLocationPayload(data);
  },
};
