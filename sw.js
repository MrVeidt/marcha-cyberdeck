/* Service worker da versão web (iPhone/navegador): guarda o app inteiro para funcionar offline.
   Gerado no build a partir de sw.template.js (versão e lista de arquivos preenchidas pelo vite.config.ts). */
const VERSION = 'mxuia9y8';
const FILES = ["./","./apple-touch-icon.png","./assets/index-BojQyvRf.css","./assets/index-CccPP327.js","./assets/orbitron-latin-500-normal-BCCupJ8c.woff","./assets/orbitron-latin-500-normal-DQ2gt4P1.woff2","./assets/orbitron-latin-800-normal-CQafOXEd.woff2","./assets/orbitron-latin-800-normal-P4cBi4I7.woff","./assets/press-start-2p-cyrillic-400-normal-DBn7fddJ.woff2","./assets/press-start-2p-cyrillic-ext-400-normal-CIYZrvmP.woff2","./assets/press-start-2p-greek-400-normal-DQfalijU.woff2","./assets/press-start-2p-latin-400-normal-KLytu4cr.woff","./assets/press-start-2p-latin-400-normal-_wFEWmAB.woff2","./assets/press-start-2p-latin-ext-400-normal-DBgyq7ky.woff","./assets/press-start-2p-latin-ext-400-normal-DpfYvR5A.woff2","./assets/share-tech-mono-latin-400-normal-15MgdvEM.woff","./assets/share-tech-mono-latin-400-normal-CCqdbj5z.woff2","./assets/silkscreen-latin-400-normal-CtPo2yA5.woff2","./assets/silkscreen-latin-400-normal-D0DfPJut.woff","./assets/silkscreen-latin-700-normal-BjMPLkh0.woff","./assets/silkscreen-latin-700-normal-CSE2nhgM.woff2","./assets/space-grotesk-latin-400-normal-BnQMeOim.woff","./assets/space-grotesk-latin-400-normal-CJ-V5oYT.woff2","./assets/space-grotesk-latin-500-normal-CNSSEhBt.woff","./assets/space-grotesk-latin-500-normal-lFbtlQH6.woff2","./assets/space-grotesk-latin-700-normal-CwsQ-cCU.woff","./assets/space-grotesk-latin-700-normal-RjhwGPKo.woff2","./assets/space-grotesk-latin-ext-400-normal-CfP_5XZW.woff2","./assets/space-grotesk-latin-ext-400-normal-DRPE3kg4.woff","./assets/space-grotesk-latin-ext-500-normal-3dgZTiw9.woff","./assets/space-grotesk-latin-ext-500-normal-DUe3BAxM.woff2","./assets/space-grotesk-latin-ext-700-normal-BQnZhY3m.woff2","./assets/space-grotesk-latin-ext-700-normal-HVCqSBdx.woff","./assets/space-grotesk-vietnamese-400-normal-B7xT_GF5.woff2","./assets/space-grotesk-vietnamese-400-normal-BIWiOVfw.woff","./assets/space-grotesk-vietnamese-500-normal-BmEvtly_.woff2","./assets/space-grotesk-vietnamese-500-normal-BTqKIpxg.woff","./assets/space-grotesk-vietnamese-700-normal-DMty7AZE.woff2","./assets/space-grotesk-vietnamese-700-normal-Duxec5Rn.woff","./assets/unbounded-cyrillic-700-normal-BKv7sql3.woff","./assets/unbounded-cyrillic-700-normal-BnWDpkfm.woff2","./assets/unbounded-cyrillic-900-normal-PukI78a9.woff","./assets/unbounded-cyrillic-900-normal-_ZC4uVSi.woff2","./assets/unbounded-latin-700-normal-CaoNriVp.woff2","./assets/unbounded-latin-700-normal-CZtriu5h.woff","./assets/unbounded-latin-900-normal-4cp7xOrc.woff","./assets/unbounded-latin-900-normal-DrIEwloP.woff2","./assets/unbounded-latin-ext-700-normal-BLzWLLjG.woff2","./assets/unbounded-latin-ext-700-normal-C5zWdd_U.woff","./assets/unbounded-latin-ext-900-normal-B5P44sdX.woff2","./assets/unbounded-latin-ext-900-normal-CDSUdEfC.woff","./assets/unbounded-vietnamese-700-normal-Bvu7IMCd.woff","./assets/unbounded-vietnamese-700-normal-CjKRcRIV.woff2","./assets/unbounded-vietnamese-900-normal-BuhHLwBE.woff2","./assets/unbounded-vietnamese-900-normal-Ca71clKU.woff","./assets/web-BjKL51lK-C8HT22Wv.js","./assets/web-D_9YwuHd.js","./favicon.png","./favicon.svg","./icon-192.png","./icon-512.png","./icons.svg","./index.html","./logo-big.png","./logo.png","./manifest.webmanifest","./sinais/bossa.mp4","./sinais/carimbo.mp4","./sinais/coco-1.mp4","./sinais/coco-2.mp4","./sinais/coco-3.mp4","./sinais/convencao.mp4","./sinais/drum-and-bass.mp4","./sinais/frevo.mp4","./sinais/funk-1.mp4","./sinais/funk-2.mp4","./sinais/funk-3.mp4","./sinais/funk-4.mp4","./sinais/funk-5.mp4","./sinais/funk-turbinado-2.mp4","./sinais/funk-turbinado.mp4","./sinais/galope.mp4","./sinais/ijexa-1.mp4","./sinais/ijexa-2.mp4","./sinais/ijexa-4.mp4","./sinais/jongo.mp4","./sinais/jungle-beat.mp4","./sinais/maracatu.mp4","./sinais/metal.mp4","./sinais/pagode-baiano.mp4","./sinais/pediu-pra-parar.mp4","./sinais/pop-2.mp4","./sinais/pop.mp4","./sinais/rock.mp4","./sinais/samba-2.mp4","./sinais/samba-funk.mp4","./sinais/samba-reggae.mp4","./sinais/samba.mp4","./sinais/soul-1.mp4","./sinais/soul-2.mp4","./sinais/trappin.mp4","./sinais/xote.mp4"];
const CACHE = `marcha-${VERSION}`;

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    const c = await caches.open(CACHE);
    // um por um: se algum falhar, o resto continua (tenta de novo na próxima abertura)
    for (const f of FILES) { try { await c.add(new Request(f, { cache: 'reload' })); } catch { /* ignora */ } }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith('marcha-') && k !== CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});

/** Safari pede vídeo em pedaços (Range); o cache guarda o arquivo inteiro, então fatiamos aqui. */
async function rangeResponse(req, res) {
  const m = /bytes=(\d*)-(\d*)/.exec(req.headers.get('range') || '');
  const buf = await res.arrayBuffer();
  const size = buf.byteLength;
  let start = m && m[1] ? Number(m[1]) : 0;
  let end = m && m[2] ? Number(m[2]) : size - 1;
  if (!m || !m[1]) { start = Math.max(0, size - (m && m[2] ? Number(m[2]) : size)); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': res.headers.get('Content-Type') || 'video/mp4',
      'Content-Range': `bytes ${start}-${end}/${size}`,
      'Content-Length': String(end - start + 1),
      'Accept-Ranges': 'bytes',
    },
  });
}

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // vídeos de ensino (GitHub) vão direto pela internet
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const hit = await c.match(req, { ignoreSearch: true });
    if (hit) return req.headers.has('range') ? rangeResponse(req, hit) : hit;
    try { return await fetch(req); }
    catch {
      if (req.mode === 'navigate') return (await c.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
