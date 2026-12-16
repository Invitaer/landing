// Base URLs of the other Invitae apps. NEXT_PUBLIC_* values are fixed at build
// time; without them each app is looked up on its dev port on the host this
// page was opened from, so it also works when opened by LAN IP from a phone.

const API_PORT = 3000;
const INVITATION_PORT = 8095;
const USER_DASHBOARD_PORT = 8091;

function trimSlash(url: string): string {
  return url.replace(/\/+$/, '');
}

function sameHostUrl(port: number): string {
  if (typeof window === 'undefined') return `http://localhost:${port}`;
  return `${window.location.protocol}//${window.location.hostname}:${port}`;
}

export function apiUrl(): string {
  return trimSlash(process.env.NEXT_PUBLIC_API_URL || sameHostUrl(API_PORT));
}

export function invitationUrl(): string {
  return trimSlash(process.env.NEXT_PUBLIC_INVITATION_URL || sameHostUrl(INVITATION_PORT));
}

export function userDashboardUrl(): string {
  return trimSlash(process.env.NEXT_PUBLIC_USER_DASHBOARD_URL || sameHostUrl(USER_DASHBOARD_PORT));
}
