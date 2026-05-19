export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function unwrapPayload<T>(payload: unknown): T {
  if (isRecord(payload) && "data" in payload) {
    return (payload as { data: T }).data;
  }
  return payload as T;
}

export function normalizeId(value: unknown): string {
  if (typeof value === "string" && value.trim()) return value.trim();
  if (typeof value === "number" && Number.isFinite(value)) return String(value);
  if (isRecord(value) && typeof value.$oid === "string") return value.$oid;
  return "";
}

export function readString(obj: Record<string, unknown>, ...keys: string[]): string {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "string" && value.trim()) return value.trim();
    const id = normalizeId(value);
    if (id && (key === "id" || key === "_id" || key === "driverId" || key === "teamLeadId")) {
      return id;
    }
  }
  return "";
}

export function readTeamName(obj: Record<string, unknown>): string | undefined {
  const team = obj.team;
  if (isRecord(team) && typeof team.name === "string" && team.name.trim()) {
    return team.name.trim();
  }
  const direct = readString(obj, "teamName", "team_name");
  return direct || undefined;
}

export function readNumber(obj: Record<string, unknown>, ...keys: string[]): number {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "number" && Number.isFinite(value)) return value;
  }
  return 0;
}

export function readBool(obj: Record<string, unknown>, ...keys: string[]): boolean | undefined {
  for (const key of keys) {
    const value = obj[key];
    if (typeof value === "boolean") return value;
  }
  return undefined;
}
