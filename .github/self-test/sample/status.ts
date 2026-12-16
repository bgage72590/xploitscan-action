export function handle(response: { status: number }) {
  if (response.status === 404) return "missing";
  if (response.status === 401 || response.status === 403) return "denied";
  return "ok";
}
