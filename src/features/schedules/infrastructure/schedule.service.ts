import { api } from "@/core/api/axios";
import { apiEndpoints } from "@/core/api/apiEndpoints";
import type {
  CreateSchedulePayload,
  GetAvailableDriversParams,
  GetSchedulesParams,
  Schedule,
  SchedulesListResult,
  UpdateSchedulePayload,
} from "../domain/types/schedule.types";
import type { ScheduleDriver, TeamLead } from "../domain/types/schedule.types";
import {
  mapDriversPayload,
  mapSchedulePayload,
  mapSchedulesListPayload,
  mapTeamLeadsPayload,
} from "./schedule.mapper";

const defaultLimit = 20;

export const scheduleService = {
  async getSchedules(params: GetSchedulesParams = {}): Promise<SchedulesListResult> {
    const page = params.page ?? 1;
    const limit = Math.min(params.limit ?? defaultLimit, 100);

    const { data } = await api.get(apiEndpoints.schedules, {
      params: {
        page,
        limit,
        ...(params.scheduleDate ? { scheduleDate: params.scheduleDate } : {}),
        ...(params.status ? { status: params.status } : {}),
        ...(params.warehouseId ? { warehouseId: params.warehouseId } : {}),
        ...(params.routeId ? { routeId: params.routeId } : {}),
        ...(params.teamLeadId ? { teamLeadId: params.teamLeadId } : {}),
      },
    });

    return mapSchedulesListPayload(data, page, limit);
  },

  async getScheduleById(id: string): Promise<Schedule> {
    const { data } = await api.get(apiEndpoints.schedule(id));
    return mapSchedulePayload(data);
  },

  async createSchedule(payload: CreateSchedulePayload): Promise<Schedule> {
    const clean = Object.fromEntries(
      Object.entries(payload).filter(([, v]) => v !== undefined && v !== null && v !== "")
    ) as CreateSchedulePayload;

    const res = await api.post(apiEndpoints.schedules, clean);
    // TODO(debug): remove after verifying create-schedule response shape
    console.log("RAW SCHEDULE RES:", JSON.stringify(res.data));

    const body = res?.data as
      | { status?: string; message?: string; data?: { schedule?: { id?: string } } }
      | undefined;

    if (body?.status !== "success" || !body?.data?.schedule?.id) {
      throw new Error(body?.message || "Invalid schedule response");
    }

    return mapSchedulePayload(res.data);
  },

  async updateSchedule(id: string, payload: UpdateSchedulePayload): Promise<Schedule> {
    const { data } = await api.put(apiEndpoints.schedule(id), payload);
    return mapSchedulePayload(data);
  },

  async cancelSchedule(id: string): Promise<Schedule> {
    const { data } = await api.delete(apiEndpoints.schedule(id));
    return mapSchedulePayload(data);
  },

  async getTeamLeads(): Promise<TeamLead[]> {
    const { data } = await api.get(apiEndpoints.scheduleTeamLeads);
    return mapTeamLeadsPayload(data);
  },

  async getDriversByTeamLead(teamLeadId: string): Promise<ScheduleDriver[]> {
    const { data } = await api.get(apiEndpoints.scheduleTeamLeadDrivers(teamLeadId));
    return mapDriversPayload(data);
  },

  async getAvailableDrivers(params: GetAvailableDriversParams): Promise<ScheduleDriver[]> {
    const { data } = await api.get(apiEndpoints.scheduleAvailableDrivers, {
      params: {
        routeId: params.routeId,
        scheduleDate: params.scheduleDate,
        teamLeadId: params.teamLeadId,
      },
    });
    return mapDriversPayload(data);
  },
};
