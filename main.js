const T = {
  es: {
    "nav.work":"Proyectos","nav.stack":"Stack","nav.process":"Proceso","nav.contact":"Contacto",
    "hero.status":"Disponible para nuevos proyectos","hero.h1a":"Diseño y construyo",
    "hero.lead":"Soy Gonzalo, desarrollador full stack. Llevo ideas a producción: tiendas con pagos reales, sitios a medida y paneles de administración, con foco en rendimiento y en que el negocio venda.",
    "hero.cta1":"Ver proyectos","hero.cta2":"Hablemos",
    "stats.a":"proyectos en producción","stats.b":"tecnologías integradas","stats.c":"a medida, sin plantillas",
    "work.k":"Proyectos","work.h":"Casos de estudio",
    "ol.p":"Tienda online de indumentaria femenina construida desde cero: catálogo con variantes de talle y color, checkout con Mercado Pago y transferencia, envíos configurables, cuentas de clientas y panel de administración completo.",
    "ol.f1":"Checkout con Mercado Pago, webhooks firmados y vencimiento automático de órdenes impagas",
    "ol.f2":"Auth con verificación de email, recuperación y límite de intentos",
    "ol.f3":"Panel admin con subida directa de imágenes a Cloudinary",
    "ol.f4":"Tests unitarios (Vitest) y end-to-end (Playwright), monitoreo con Sentry",
    "av.p":"Sitio de una inmobiliaria de CABA y AMBA con tema de WordPress propio, desarrollado sin constructores visuales: propiedades en venta y alquiler, tasación online en 2 minutos, reserva de visitas y blog con contenido SEO.",
    "av.f1":"Tema WordPress custom con páginas y bloques propios","av.f2":"Flujos de conversión: tasación online y reserva de visitas",
    "av.f3":"Blog con artículos orientados a SEO local","av.f4":"Identidad visual propia y rendimiento optimizado",
    "link.live":"Ver sitio en vivo ↗","link.code":"Ver código ↗","link.soon":"Demo bajo pedido",
    "work.more":"// próximos casos de estudio en camino…",
    "stack.h":"Herramientas con las que trabajo",
    "proc.k":"Proceso","proc.h":"Cómo trabajo",
    "s1.h":"Entender","s1.p":"Objetivos de negocio, usuarios y restricciones antes de escribir código.",
    "s2.h":"Diseñar","s2.p":"Identidad, estructura y flujos pensados para convertir.",
    "s3.h":"Construir","s3.p":"Código limpio, tipado y testeado, con pagos y datos reales.",
    "s4.h":"Lanzar y medir","s4.p":"Deploy, monitoreo y mejoras continuas con métricas.",
    "ct.k":"Contacto","ct.h":"¿Tenés un proyecto en mente?","ct.p":"Contame qué necesitás y lo transformamos en algo que funcione y se vea increíble.",
    "foot":"Hecho a mano con HTML, CSS y JS",
    words:["productos web","tiendas online","sitios a medida","experiencias rápidas"]
  },
  en: {
    "nav.work":"Work","nav.stack":"Stack","nav.process":"Process","nav.contact":"Contact",
    "hero.status":"Available for new projects","hero.h1a":"I design and build",
    "hero.lead":"I'm Gonzalo, a full stack developer. I take ideas to production: online stores with real payments, custom websites and admin panels, focused on performance and on making the business sell.",
    "hero.cta1":"View work","hero.cta2":"Let's talk",
    "stats.a":"projects in production","stats.b":"technologies integrated","stats.c":"custom-built, no templates",
    "work.k":"Work","work.h":"Case studies",
    "ol.p":"An online fashion store built from scratch: catalog with size and color variants, Mercado Pago and bank-transfer checkout, configurable shipping, customer accounts and a full admin panel.",
    "ol.f1":"Mercado Pago checkout, signed webhooks and automatic expiry of unpaid orders",
    "ol.f2":"Auth with email verification, password recovery and rate limiting",
    "ol.f3":"Admin panel with direct image uploads to Cloudinary",
    "ol.f4":"Unit (Vitest) and end-to-end (Playwright) tests, Sentry monitoring",
    "av.p":"Website for a real estate agency in Buenos Aires, with a custom WordPress theme built without page builders: properties for sale and rent, 2-minute online valuation, visit booking and an SEO-driven blog.",
    "av.f1":"Custom WordPress theme with bespoke pages and blocks","av.f2":"Conversion flows: online valuation and visit booking",
    "av.f3":"Blog focused on local SEO","av.f4":"Own visual identity and optimized performance",
    "link.live":"View live site ↗","link.code":"View code ↗","link.soon":"Demo on request",
    "work.more":"// more case studies coming soon…",
    "stack.h":"Tools I work with",
    "proc.k":"Process","proc.h":"How I work",
    "s1.h":"Understand","s1.p":"Business goals, users and constraints before writing code.",
    "s2.h":"Design","s2.p":"Identity, structure and flows built to convert.",
    "s3.h":"Build","s3.p":"Clean, typed, tested code with real payments and data.",
    "s4.h":"Launch & measure","s4.p":"Deploy, monitoring and continuous improvement driven by metrics.",
    "ct.k":"Contact","ct.h":"Got a project in mind?","ct.p":"Tell me what you need and we'll turn it into something that works and looks amazing.",
    "foot":"Handcrafted with HTML, CSS and JS",
    words:["web products","online stores","custom websites","fast experiences"]
  }
};
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
let lang = (navigator.language || 'es').startsWith('en') ? 'en' : 'es';
try { const st = localStorage.getItem('lang'); if (st) lang = st; } catch(e){}
function apply(){
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (v) el.textContent = v; });
  $('#lang').textContent = lang === 'es' ? 'EN' : 'ES';
  words = T[lang].words; wi = 0; ci = 0; del = false;
  try { localStorage.setItem('lang', lang); } catch(e){}
}
$('#lang').onclick = () => { lang = lang === 'es' ? 'en' : 'es'; apply(); };

// typed
let words = T.es.words, wi = 0, ci = 0, del = false;
(function type(){
  const w = words[wi % words.length], el = $('#typed');
  ci += del ? -1 : 1; el.textContent = w.slice(0, ci);
  let d = del ? 35 : 80;
  if (!del && ci >= w.length) { del = true; d = 1600; }
  else if (del && ci <= 0) { del = false; wi++; d = 350; }
  setTimeout(type, d);
})();
apply();

// reveal + counters
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .15 });
$$('.reveal').forEach(el => io.observe(el));
const cio = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return; cio.unobserve(e.target);
  const n = +e.target.dataset.count, suf = e.target.dataset.suffix || '', t0 = performance.now();
  (function f(t){ const p = Math.min((t - t0) / 1400, 1); e.target.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + suf; if (p < 1) requestAnimationFrame(f); })(t0);
}));
$$('[data-count]').forEach(el => cio.observe(el));

// glow, progress, tilt
const glow = $('.glow');
addEventListener('pointermove', e => { glow.style.left = e.clientX + 'px'; glow.style.top = e.clientY + 'px'; });
addEventListener('scroll', () => { $('.progress').style.width = (scrollY / (document.documentElement.scrollHeight - innerHeight) * 100) + '%'; }, { passive: true });
if (matchMedia('(hover:hover)').matches) $$('.tilt').forEach(el => {
  el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; el.style.transform = `perspective(1100px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg)`; });
  el.addEventListener('pointerleave', () => el.style.transform = '');
});
$('#y').textContent = new Date().getFullYear();
