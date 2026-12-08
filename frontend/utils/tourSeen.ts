const storageKey = (shareholderId: number | string) => `cabin-booking:tour-seen:${shareholderId}`;

export function hasSeenTourLocally(shareholderId: number | string): boolean {
  try {
    return window.localStorage.getItem(storageKey(shareholderId)) === "1";
  } catch {
    return false;
  }
}

export function markTourSeenLocally(shareholderId: number | string): void {
  try {
    window.localStorage.setItem(storageKey(shareholderId), "1");
  } catch {
    // Storage can be unavailable (private mode); the server flag still applies.
  }
}
