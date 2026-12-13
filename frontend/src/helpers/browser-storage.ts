export type StorageArea = "local" | "session";

export type StoredText =
  | { status: "found"; text: string }
  | { status: "missing" }
  | { status: "unavailable" };

// When storage is blocked, some browsers fail as soon as it is accessed, so this runs inside each try.
function getStorage(area: StorageArea): Storage {
  return area === "local" ? window.localStorage : window.sessionStorage;
}

export function readStoredText(area: StorageArea, key: string): StoredText {
  try {
    const text = getStorage(area).getItem(key);
    return text === null ? { status: "missing" } : { status: "found", text };
  } catch {
    return { status: "unavailable" };
  }
}

/** Returns whether the text was saved. */
export function writeStoredText(
  area: StorageArea,
  key: string,
  text: string,
): boolean {
  try {
    getStorage(area).setItem(key, text);
    return true;
  } catch {
    return false;
  }
}

/** Returns whether the text is gone. */
export function removeStoredText(area: StorageArea, key: string): boolean {
  try {
    getStorage(area).removeItem(key);
    return true;
  } catch {
    return false;
  }
}
