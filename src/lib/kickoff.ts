export const KICKOFF_STORAGE_KEY = "zd-kickoff";
export const KICKOFF_GOAL_EVENT = "kickoff:goal";

/** The ritual is optional: once per session and never with reduced motion. */
export function kickoffWanted() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  try {
    return !sessionStorage.getItem(KICKOFF_STORAGE_KEY);
  } catch {
    return false;
  }
}
