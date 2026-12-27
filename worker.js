export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname !== '/wish') return env.ASSETS.fetch(request);
    if (request.method !== 'POST') return new Response('Method not allowed', { status: 405 });
    if (request.headers.get('Origin') !== url.origin) return new Response('Forbidden', { status: 403 });

    const data = await request.json().catch(() => null);
    const wish = String(data?.wish ?? '').trim().slice(0, 200);
    if (!wish) return new Response('Wish kosong', { status: 400 });
    const name = String(data?.name ?? '').slice(0, 40);

    const res = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: env.CHAT_ID, text: `🎂 Wish dari ${name}:\n\n${wish}` })
    });
    return new Response(res.ok ? 'OK' : 'Gagal kirim', { status: res.ok ? 200 : 502 });
  }
};
