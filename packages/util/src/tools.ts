export function mapObject<T extends object, K extends keyof T, R>(
  obj: T,
  fn: (key: K, value: T[K]) => R,
): R[] {
  return (Object.keys(obj) as K[]).map((key) => fn(key, obj[key]));
}
