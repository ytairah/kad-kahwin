// Temporary: checks which kind of Vercel function works.
export function GET(request) {
  return new Response(JSON.stringify({ ok: 1, web: typeof request?.headers?.get === 'function', node: process.version }), { headers: { 'content-type': 'application/json' } });
}
