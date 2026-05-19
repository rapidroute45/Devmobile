import { useAuthStore } from "@/features/auth/application/store/authStore";
import {
  canManageSchedules,
  isDispatchManagerRole,
  isDriverRole,
} from "@/features/auth/domain/models/user.model";
import { DriverSchedulesStackNavigator } from "@/app/navigation/DriverSchedulesStackNavigator";
import { SchedulesStackNavigator } from "@/app/navigation/SchedulesStackNavigator";
import { PlaceholderTabScreen } from "@/features/home/presentation/screens/PlaceholderTabScreen";

export function ScheduleTabScreen() {
  const role = useAuthStore((s) => s.user?.role);

  if (isDriverRole(role)) {
    return <DriverSchedulesStackNavigator />;
  }

  if (canManageSchedules(role) || isDispatchManagerRole(role)) {
    return <SchedulesStackNavigator />;
  }

  return (
    <PlaceholderTabScreen
      title="Schedule"
      description="Your daily schedule will appear here."
    />
  );
}
