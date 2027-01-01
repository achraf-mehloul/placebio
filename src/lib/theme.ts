const STORAGE_KEY = "theme";

/** Runs at the top of the page before the first paint, so a returning night-mode visitor sees no light flash. */
export const THEME_SCRIPT = `try{if(localStorage.getItem("${STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch{}`;

export function isNight() {
  return document.documentElement.classList.contains("dark");
}

export function setNight(night: boolean) {
  document.documentElement.classList.toggle("dark", night);
  try {
    localStorage.setItem(STORAGE_KEY, night ? "dark" : "light");
  } catch {
    // Storage can be blocked in in-app browsers; the switch still works for this visit.
  }
}
