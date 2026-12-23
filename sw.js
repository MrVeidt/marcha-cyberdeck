/* Service worker da versão web (iPhone/navegador): guarda o app inteiro para funcionar offline.
   Gerado no build a partir de sw.template.js (versão e lista de arquivos preenchidas pelo vite.config.ts). */
const VERSION = 'my0p2jkx';
const FILES = ["./","./apple-touch-icon.png","./arte/aluno-agogo.png","./arte/aluno-caixa.png","./arte/aluno-chocalho.png","./arte/aluno-repique.png","./arte/aluno-surdo12.png","./arte/aluno-surdo3.png","./arte/aluno-tamborim.png","./arte/aluno-timbal.png","./arte/anil.png","./arte/areia-manha.png","./arte/areia-noite.png","./arte/areia-tarde.png","./arte/assombro.png","./arte/aurora.png","./arte/bambu.png","./arte/bit.png","./arte/brasa.png","./arte/breu.png","./arte/capa.png","./arte/cavaleiro.png","./arte/ceu-manha.png","./arte/ceu-noite.png","./arte/ceu-tarde.png","./arte/constela.png","./arte/fliper.png","./arte/fundo-claro.png","./arte/fundo-escuro.png","./arte/guardia.png","./arte/guerreiro.png","./arte/lunar.png","./arte/mar-manha.png","./arte/mar-noite.png","./arte/mar-tarde.png","./arte/mare.png","./arte/mestre.png","./arte/metal.png","./arte/ninja.png","./arte/nuvem1-manha.png","./arte/nuvem1-noite.png","./arte/nuvem1-tarde.png","./arte/nuvem2-manha.png","./arte/nuvem2-noite.png","./arte/nuvem2-tarde.png","./arte/pirata.png","./arte/porta.png","./arte/rubra.png","./arte/tartaruga.png","./arte/vagalume.png","./arte/vento.png","./assets/chakra-petch-latin-400-normal-D7EtbySE.woff","./assets/chakra-petch-latin-400-normal-SafcrIr2.woff2","./assets/chakra-petch-latin-500-normal-BR1ody1F.woff2","./assets/chakra-petch-latin-500-normal-CnUQnZ4D.woff","./assets/chakra-petch-latin-600-normal-DQKfcdKo.woff","./assets/chakra-petch-latin-600-normal-DVQm9bgb.woff2","./assets/chakra-petch-latin-700-normal-CnDBPjkL.woff2","./assets/chakra-petch-latin-700-normal-D1s_c2du.woff","./assets/index-Dpcr13Sb.css","./assets/index-ll3oY6D5.js","./assets/jersey-10-latin-400-normal-B8YT2i2g.woff","./assets/jersey-10-latin-400-normal-DrL73VYW.woff2","./assets/press-start-2p-cyrillic-400-normal-DBn7fddJ.woff2","./assets/press-start-2p-cyrillic-ext-400-normal-CIYZrvmP.woff2","./assets/press-start-2p-greek-400-normal-DQfalijU.woff2","./assets/press-start-2p-latin-400-normal-KLytu4cr.woff","./assets/press-start-2p-latin-400-normal-_wFEWmAB.woff2","./assets/press-start-2p-latin-ext-400-normal-DBgyq7ky.woff","./assets/press-start-2p-latin-ext-400-normal-DpfYvR5A.woff2","./assets/web-BjKL51lK-WgakDDNZ.js","./assets/web-DO8xE_VP.js","./favicon.png","./favicon.svg","./icon-192.png","./icon-512.png","./icons.svg","./index.html","./logo-big.png","./logo.png","./manifest.webmanifest","./sinais/bossa.mp4","./sinais/carimbo.mp4","./sinais/coco-1.mp4","./sinais/coco-2.mp4","./sinais/coco-3.mp4","./sinais/convencao-t.mp4","./sinais/convencao.png","./sinais/drum-and-bass.mp4","./sinais/frevo.mp4","./sinais/funk-1.mp4","./sinais/funk-2.mp4","./sinais/funk-3.mp4","./sinais/funk-4.mp4","./sinais/funk-5.mp4","./sinais/funk-turbinado-2.mp4","./sinais/funk-turbinado.mp4","./sinais/galope.mp4","./sinais/ijexa-1.mp4","./sinais/ijexa-2.mp4","./sinais/ijexa-4.mp4","./sinais/jongo.mp4","./sinais/jungle-beat.mp4","./sinais/maracatu.mp4","./sinais/metal.mp4","./sinais/pagode-baiano.mp4","./sinais/pediu-pra-parar.mp4","./sinais/pop-2.mp4","./sinais/pop.mp4","./sinais/rock.mp4","./sinais/samba-2.mp4","./sinais/samba-funk.mp4","./sinais/samba-reggae.mp4","./sinais/samba.mp4","./sinais/soul-1.mp4","./sinais/soul-2.mp4","./sinais/trappin.mp4","./sinais/xote.mp4"];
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
    const hit = await c.match(req, { ignoreSearch: true, ignoreVary: true });
    if (hit) return req.headers.has('range') ? rangeResponse(req, hit) : hit;
    try { return await fetch(req); }
    catch {
      if (req.mode === 'navigate') return (await c.match('./index.html')) || Response.error();
      return Response.error();
    }
  })());
});
