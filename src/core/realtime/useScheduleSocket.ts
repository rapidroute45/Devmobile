import { useEffect, useRef } from "react";
import { getRealtimeSocket } from "./socketClient";

export type ScheduleSocketEvents = {
  onAssignmentResponse?: (payload: unknown) => void;
  onRouteStarted?: (payload: unknown) => void;
  onLocationUpdated?: (payload: unknown) => void;
  onRouteCompleted?: (payload: unknown) => void;
};

/**
 * Joins the `schedule:<id>` room for the duration of the screen and forwards
 * the four execution events. Cleans up listeners + leaves the room on unmount
 * so we never leak handlers between routes.
 */
export function useScheduleSocket(
  scheduleId: string | undefined,
  handlers: ScheduleSocketEvents
) {
  const handlersRef = useRef(handlers);
  handlersRef.current = handlers;

  useEffect(() => {
    if (!scheduleId) return;
    const socket = getRealtimeSocket();
    if (!socket) return;

    const join = () => socket.emit("schedule:join", scheduleId);

    const onResponse = (payload: unknown) =>
      handlersRef.current.onAssignmentResponse?.(payload);
    const onStarted = (payload: unknown) =>
      handlersRef.current.onRouteStarted?.(payload);
    const onLocation = (payload: unknown) =>
      handlersRef.current.onLocationUpdated?.(payload);
    const onCompleted = (payload: unknown) =>
      handlersRef.current.onRouteCompleted?.(payload);

    socket.on("connect", join);
    socket.on("assignment_response", onResponse);
    socket.on("route_started", onStarted);
    socket.on("location_updated", onLocation);
    socket.on("route_completed", onCompleted);

    if (socket.connected) {
      join();
    } else {
      socket.connect();
    }

    return () => {
      socket.emit("schedule:leave", scheduleId);
      socket.off("connect", join);
      socket.off("assignment_response", onResponse);
      socket.off("route_started", onStarted);
      socket.off("location_updated", onLocation);
      socket.off("route_completed", onCompleted);
    };
  }, [scheduleId]);
}
