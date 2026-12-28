export default {
  async fetch() {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };
    const r = await fetch('https://call1.tgju.org/ajax.json?_=' + Date.now(),
      { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!r.ok) return new Response('TGJU error ' + r.status, { status: 502, headers: cors });
    const { current: c } = await r.json();
    return Response.json({ current: {
      price_dollar_rl: c.price_dollar_rl, geram18: c.geram18,
      mesghal: c.mesghal, ons: c.ons
    } }, { headers: cors });
  }
};
