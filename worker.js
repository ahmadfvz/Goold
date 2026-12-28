// آخرین پیام کانال که عددی در بازهٔ مورد انتظار دارد
async function channel(name, min, max) {
  try {
    const r = await fetch('https://t.me/s/' + name, { headers: { 'User-Agent': 'Mozilla/5.0' } });
    const blocks = (await r.text()).split('tgme_widget_message_wrap').slice(1).reverse();
    for (const b of blocks) {
      const m = b.match(/tgme_widget_message_text[^>]*>([\s\S]*?)<\/div>/);
      if (!m) continue;
      const text = m[1].replace(/<br\/?>/g, ' ').replace(/<[^>]+>/g, '')
        .replace(/&#?\w+;/g, ' ')
        .replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
      const nums = (text.match(/\d[\d,٬]*(\.\d+)?/g) || []).filter(n => !/^20[2-3]\d$/.test(n));
      const value = nums.map(n => Number(n.replace(/[,٬]/g, ''))).find(n => n >= min && n <= max);
      if (value) return { value, time: b.match(/datetime="([^"]+)"/)?.[1], text: text.slice(0, 120) };
    }
  } catch (e) {}
  return null;
}

export default {
  async fetch() {
    const cors = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' };
    const [ons, usd] = await Promise.all([
      channel('xauusd_pricee', 1000, 10000),
      channel('dollar_tehran3bze', 100000, 999999)]);
    const tg = { ons, usd };
    const r = await fetch('https://call1.tgju.org/ajax.json?_=' + Date.now(),
      { headers: { 'User-Agent': 'Mozilla/5.0' } });
    if (!r.ok) return Response.json({ current: {}, tg }, { headers: cors });
    const { current: c } = await r.json();
    return Response.json({ tg, current: {
      price_dollar_rl: c.price_dollar_rl, geram18: c.geram18,
      mesghal: c.mesghal, ons: c.ons
    } }, { headers: cors });
  }
};
