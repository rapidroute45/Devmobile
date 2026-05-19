import { z } from "zod";
import { vehicleTypes } from "../types/route.types";

const hhmmRegex = /^([01]\d|2[0-3]):[0-5]\d$/;

export const routeFormSchema = z.object({
  routeNumber: z.string().min(1, "Route number is required").max(64, "Route number is too long"),
  routeName: z.string().min(1, "Route name is required").max(128, "Route name is too long"),
  arrivalTime: z
    .string()
    .min(1, "Arrival time is required")
    .regex(hhmmRegex, "Use 24-hour format HH:mm"),
  departureTime: z
    .string()
    .min(1, "Departure time is required")
    .regex(hhmmRegex, "Use 24-hour format HH:mm"),
  vehicleType: z.enum(vehicleTypes, { message: "Select a vehicle type" }),
});

export type RouteFormValues = z.infer<typeof routeFormSchema>;

export const updateRouteFormSchema = routeFormSchema.partial().refine(
  (values) => Object.values(values).some((value) => value !== undefined && value !== ""),
  { message: "Update at least one field" }
);

export type UpdateRouteFormValues = z.infer<typeof updateRouteFormSchema>;
