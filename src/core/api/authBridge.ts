type AuthApiHandlers = {
  getToken: () => string | null;
  onUnauthorized: () => Promise<void>;
};

let handlers: AuthApiHandlers = {
  getToken: () => null,
  onUnauthorized: async () => {},
};

/** Wire Zustand auth into Axios without circular imports. */
export function registerAuthApiBridge(next: AuthApiHandlers) {
  handlers = next;
}

export function getAuthTokenForApi() {
  return handlers.getToken();
}

export async function notifyUnauthorizedFromApi() {
  await handlers.onUnauthorized();
}
