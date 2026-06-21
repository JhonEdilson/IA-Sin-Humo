// ponytail: limiter in-memory, best-effort en serverless. Cada instancia de Vercel tiene su
// propio Map y las instancias reciclan, así que NO es un límite global exacto: es una red de
// contención barata contra ráfagas. Suficiente para una demo sin dominio. Si esto recibe
// tráfico real distribuido, cambiar a Upstash Ratelimit (@upstash/ratelimit + Redis).
type Entry = { count: number; resetAt: number };

const buckets = new Map<string, Entry>();

export function rateLimit(key: string, limit = 5, windowMs = 60_000): boolean {
  const now = Date.now();
  const entry = buckets.get(key);

  if (!entry || now > entry.resetAt) {
    buckets.set(key, { count: 1, resetAt: now + windowMs });
    return true;
  }

  entry.count += 1;
  return entry.count <= limit;
}

export function clientIp(request: Request): string {
  // En Vercel la IP real llega en x-forwarded-for (la primera de la lista).
  const xff = request.headers.get("x-forwarded-for");
  return xff?.split(",")[0]?.trim() || "unknown";
}
