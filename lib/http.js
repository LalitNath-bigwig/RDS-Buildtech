// False when the request comes from another website.
export function sameSite(request) {
  const origin = request.headers.get("origin");
  if (!origin) return true;
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  return origin === `https://${host}` || origin === `http://${host}`;
}

// True when one visitor sends more than `max` requests in `minutes`.
const hits = new Map();

export function tooMany(request, name, max, minutes) {
  const ip = request.headers.get("x-forwarded-for")?.split(",").at(-1).trim();
  const key = `${name}:${ip}`;
  const count = (hits.get(key) || 0) + 1;
  if (count === 1) setTimeout(() => hits.delete(key), minutes * 60 * 1000);
  hits.set(key, count);
  return count > max;
}
