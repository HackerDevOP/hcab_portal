export function get(key: string) {
  const storage = localStorage.getItem(key);
  return storage ? JSON.parse(storage) : null;
}

export function set(key: string, object: object) {
  return localStorage.setItem(key, JSON.stringify(object));
}

export function remove(key: string): string {
  localStorage.removeItem(key);
  return `Data removed from storage ${key}`;
}

export function clear(): string {
  localStorage.clear();
  return `Storage cleared successfully`;
}
