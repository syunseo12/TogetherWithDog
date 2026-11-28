const regions = new Map([
  ['서울', '6110000'], ['부산', '6260000'], ['대구', '6270000'], ['인천', '6280000'],
  ['광주', '6290000'], ['대전', '6300000'], ['울산', '6310000'], ['세종', '5690000'],
  ['경기', '6410000'], ['강원', '6530000'], ['충북', '6430000'], ['충남', '6440000'],
  ['전북', '6540000'], ['전남', '6460000'], ['경북', '6470000'], ['경남', '6480000'],
  ['제주', '6500000'],
]);

function dateLabel(value) {
  return String(value ?? '').replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
}

async function getNotices(request, url, env, ctx) {
  const region = url.searchParams.get('region') ?? '';
  if (region && !regions.has(region)) return Response.json({ ok: false }, { status: 400 });
  if (!env.ANIMAL_GOV_SERVICE_KEY) return Response.json({ ok: false }, { status: 503 });
  const now = Date.now();
  const koreanTime = new Date(now + 9 * 3600000);
  const today = koreanTime.toISOString().slice(0, 10);
  const secondsUntilMidnight = Math.floor((86400000 - (koreanTime.getTime() % 86400000)) / 1000);
  const cacheUrl = new URL(url.pathname, url.origin);
  cacheUrl.searchParams.set('active-on', today);
  if (region) cacheUrl.searchParams.set('region', region);
  const cacheKey = new Request(cacheUrl, { method: request.method });
  const cache = globalThis.caches?.default;
  try {
    const cached = await cache?.match(cacheKey);
    if (cached) return cached;
  } catch {
    // A cache failure should not prevent a live lookup.
  }

  const api = new URL('https://apis.data.go.kr/1543061/abandonmentPublicService_v2/abandonmentPublic_v2');
  api.search = new URLSearchParams({
    serviceKey: env.ANIMAL_GOV_SERVICE_KEY,
    upkind: '417000',
    state: 'notice',
    pageNo: '1',
    numOfRows: '100',
    _type: 'json',
  });
  if (region) api.searchParams.set('upr_cd', regions.get(region));

  try {
    const response = await fetch(api, { signal: AbortSignal.timeout(16000) });
    const result = (await response.json()).response;
    if (!response.ok || String(result?.header?.resultCode).padStart(2, '0') !== '00' || !result.body) {
      return Response.json({ ok: false }, { status: 502 });
    }
    const items = result.body.items?.item ?? [];
    const dogs = (Array.isArray(items) ? items : [items])
      .filter((dog) => {
        const end = dateLabel(dog?.noticeEdt);
        return dog?.desertionNo && /^\d{4}-\d{2}-\d{2}$/.test(end) && end >= today;
      })
      .slice(0, 18)
      .map((dog) => ({
        id: String(dog.desertionNo),
        breed: dog.kindNm || String(dog.kindCd ?? '').replace(/^\[개\]\s*/, ''),
        sex: dog.sexCd,
        age: dog.age,
        image_url: dog.popfile1 || dog.popfile || dog.filename,
        shelter_name: dog.careNm,
        shelter_phone: dog.careTel,
        process_state: dog.processState,
        notice_end: dateLabel(dog.noticeEdt),
        notice_no: dog.noticeNo,
        found_at: dog.happenPlace,
        features: dog.specialMark,
      }));
    const reply = Response.json({ ok: true, data: dogs }, { headers: { 'Cache-Control': 'public, max-age=' + Math.min(300, secondsUntilMidnight) } });
    if (cache) ctx.waitUntil(cache.put(cacheKey, reply.clone()).catch(() => {}));
    return reply;
  } catch {
    return Response.json({ ok: false }, { status: 502 });
  }
}

export default {
  async fetch(request, env, ctx) {
    if (request.method !== 'GET' && request.method !== 'HEAD') return new Response(null, { status: 405 });
    const url = new URL(request.url);
    if (url.pathname === '/api/adoption-notices' && request.method === 'GET') return getNotices(request, url, env, ctx);
    const asset = assets[url.pathname === '/' ? '/index.html' : url.pathname];
    if (!asset) return new Response(null, { status: 404 });
    const body = request.method === 'HEAD' ? null : Uint8Array.from(atob(asset.data), (value) => value.charCodeAt(0));
    return new Response(body, { headers: { 'Content-Type': asset.type, 'Cache-Control': url.pathname.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache' } });
  },
};
