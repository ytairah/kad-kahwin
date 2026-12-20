// Temporary: checks that firebase-admin loads.
export async function GET() {
  try { const m = await import('./_lib/server.js'); let e = null; try { m.admin(); } catch (x) { e = String(x.message); }
    return new Response(JSON.stringify({ ok: 1, adminErr: e })); }
  catch (x) { return new Response(JSON.stringify({ importErr: String(x && x.stack || x) }), { status: 500 }); }
}
