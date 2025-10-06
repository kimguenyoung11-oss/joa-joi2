
const PRODUCTS = [{"id": "aurora-tote", "name": "Aurora Tote", "price": 149.0, "color": "Caramello", "material": "Pelle vegana", "desc": "Tote minimal con manici morbidi e interno capiente.", "image": "assets/images/aurora-tote.jpg", "tags": ["tote", "work"], "collection": "tote"}, {"id": "luna-cross", "name": "Luna Crossbody", "price": 119.0, "color": "Avorio", "material": "Pelle martellata", "desc": "Tracolla compatta con patta magnetica e tasca interna.", "image": "assets/images/luna-cross.jpg", "tags": ["crossbody", "daily"], "collection": "crossbody"}, {"id": "aria-shoulder", "name": "Aria Shoulder", "price": 129.0, "color": "Nero", "material": "Pelle liscia", "desc": "Borsa a spalla con silhouette morbida e profilo pulito.", "image": "assets/images/aria-shoulder.jpg", "tags": ["shoulder", "evening"], "collection": "shoulder"}, {"id": "sole-mini", "name": "Sole Mini", "price": 99.0, "color": "Miele", "material": "Pelle saffiano", "desc": "Mini bag con tracolla removibile, perfetta per la sera.", "image": "assets/images/sole-mini.jpg", "tags": ["mini", "evening"], "collection": "mini"}, {"id": "eden-hobo", "name": "Eden Hobo", "price": 149.0, "color": "Oliva", "material": "Pelle martellata", "desc": "Hobo morbida con zip superiore e tasche organizzate.", "image": "assets/images/eden-hobo.jpg", "tags": ["hobo", "daily"], "collection": "hobo"}, {"id": "muse-satchel", "name": "Muse Satchel", "price": 169.0, "color": "Bordeaux", "material": "Pelle pieno fiore", "desc": "Satchel strutturata con manico e tracolla regolabile.", "image": "assets/images/muse-satchel.jpg", "tags": ["satchel", "work"], "collection": "satchel"}, {"id": "nuvola-bucket", "name": "Nuvola Bucket", "price": 129.0, "color": "Crema", "material": "Pelle scamosciata", "desc": "Bucket bag con chiusura a coulisse e base rigida.", "image": "assets/images/nuvola-bucket.jpg", "tags": ["bucket", "daily"], "collection": "bucket"}, {"id": "via-backpack", "name": "Via Backpack", "price": 179.0, "color": "Cuoio", "material": "Pelle pieno fiore", "desc": "Zaino slim con tasca frontale e scomparto laptop 13”.", "image": "assets/images/via-backpack.jpg", "tags": ["backpack", "work"], "collection": "backpack"}, {"id": "duna-tote", "name": "Duna Tote", "price": 139.0, "color": "Sabbia", "material": "Pelle vegana", "desc": "Tote leggera con interno organizzato in 3 scomparti.", "image": "assets/images/duna-tote.jpg", "tags": ["tote", "daily"], "collection": "tote"}, {"id": "vela-cross", "name": "Vela Crossbody", "price": 109.0, "color": "Nude", "material": "Pelle liscia", "desc": "Crossbody essenziale con tracolla regolabile.", "image": "assets/images/vela-cross.jpg", "tags": ["crossbody", "daily"], "collection": "crossbody"}, {"id": "nox-mini", "name": "Nox Mini", "price": 95.0, "color": "Nero", "material": "Pelle martellata", "desc": "Mini con pattina e dettaglio metallico dorato.", "image": "assets/images/nox-mini.jpg", "tags": ["mini", "evening"], "collection": "mini"}, {"id": "campo-hobo", "name": "Campo Hobo", "price": 149.0, "color": "Muschio", "material": "Pelle scamosciata", "desc": "Hobo capiente con profilo morbido e cuciture a vista.", "image": "assets/images/campo-hobo.jpg", "tags": ["hobo", "daily"], "collection": "hobo"}];

function €(p){return "€ " + p.toFixed(2).replace('.', ',');}
function byId(id){return document.getElementById(id);}
function toast(msg){const t=byId('toast'); if(!t) return; t.textContent = msg; t.style.display='block'; setTimeout(()=>t.style.display='none',1800);}

function card(p){
  return `<div class="card" role="listitem">
    <img src="${p.image}" alt="${p.name}" loading="lazy">
    <div class="meta">
      <div>
        <div><strong>${p.name}</strong></div>
        <div class="small">${p.material} · ${p.color}</div>
      </div>
      <div class="price">${€(p.price)}</div>
    </div>
    <div class="actions" style="margin-top:8px">
      <a class="btn" href="product.html?id=${p.id}" aria-label="Dettagli ${p.name}">Dettagli</a>
      <a class="btn btn-outline" href="https://wa.me/390000000000?text=Ciao%20Joa%20%26%20Joi%2C%20vorrei%20ordinare%20la%20borsa%20${encodeURIComponent(p.name)}">Ordina su WhatsApp</a>
    </div>
  </div>`;
}

function renderGrid(elId, list){ byId(elId).innerHTML = list.map(card).join(''); }

function getParam(name){ const url = new URL(window.location.href); return url.searchParams.get(name); }

function initShop(){
  const q = byId('q'), collection = byId('collection'), material = byId('material'), maxp = byId('maxp'), maxp_val = byId('maxp_val'), count = byId('count');
  function apply(){
    const query = (q.value||'').toLowerCase();
    const col = collection.value; const mat = material.value; const mpx = parseFloat(maxp.value);
    const res = PRODUCTS.filter(p => 
      (query==='' || p.name.toLowerCase().includes(query) || p.desc.toLowerCase().includes(query)) &&
      (col==='' || p.tags.includes(col)) &&
      (mat==='' || p.material===mat) &&
      (p.price <= mpx)
    );
    renderGrid('grid', res);
    count.textContent = res.length + " modelli";
  }
  q.oninput = apply; collection.onchange = apply; material.onchange = apply; maxp.oninput = () => { maxp_val.textContent = "€ " + maxp.value; apply(); };
  apply();
}

function renderCollections(){
  // derive collections from tags
  const cols = Array.from(new Set(PRODUCTS.map(p=>p.collection)));
  const el = byId('cols');
  const html = cols.map(c => {
    const subset = PRODUCTS.filter(p=>p.collection===c).slice(0,4);
    return `<div class="card">
      <div style="display:flex;align-items:center;justify-content:space-between;">
        <h3 style="margin:0;text-transform:capitalize">${c}</h3>
        <a class="btn btn-outline" href="shop.html?collection=${c}">Vedi tutti</a>
      </div>
      <div class="grid" style="grid-template-columns:repeat(4,1fr);gap:10px;margin-top:12px">
        ${subset.map(p=>`<a href='product.html?id=${p.id}' aria-label='Vai a ${p.name}'><img src='${p.image}' alt='${p.name}' style='border-radius:10px' loading='lazy'></a>`).join('')}
      </div>
    </div>`
  }).join('');
  el.innerHTML = html;
}

function renderProduct(){
  const id = getParam('id') || '';
  const p = PRODUCTS.find(x=>x.id===id) || PRODUCTS[0];
  if(byId('crumbs')){
    byId('crumbs').innerHTML = `<a href="index.html" class="small">Home</a> / <a class="small" href="shop.html">Shop</a> / <span class="small">${p.name}</span>`;
  }
  const el = byId('product');
  el.innerHTML = `
    <div><img src="${p.image}" alt="${p.name}"></div>
    <div>
      <h1>${p.name}</h1>
      <div class="small">${p.material} · ${p.color}</div>
      <h3 style="margin-top:6px">${€(p.price)}</h3>
      <p style="margin-top:10px">${p.desc}</p>

      <div class="specs">
        <span class="badge">Garanzia 24 mesi</span>
        <span class="badge">Reso 14 giorni</span>
        <span class="badge">Spedizione 48h</span>
      </div>

      <div class="actions">
        <a class="btn" href="https://wa.me/390000000000?text=Ciao%20Joa%20%26%20Joi%2C%20vorrei%20ordinare%20la%20borsa%20${encodeURIComponent(p.name)}">Ordina su WhatsApp</a>
        <a class="btn btn-outline" href="mailto:ordini@joaandjoi.it?subject=Ordine%20${encodeURIComponent(p.name)}&body=Vorrei%20ordinare%20${encodeURIComponent(p.name)}">Ordina via Email</a>
        <a class="btn btn-outline" href="shop.html">Torna allo shop</a>
      </div>
    </div>`;

  // JSON-LD Product
  const ld = {
    "@context":"https://schema.org/",
    "@type":"Product",
    "name": p.name,
    "image": [location.origin + "/" + p.image],
    "description": p.desc,
    "brand": "Joa & Joi",
    "offers": {
      "@type":"Offer",
      "priceCurrency":"EUR",
      "price": p.price.toFixed(2),
      "availability":"https://schema.org/InStock"
    }
  };
  const tag = document.getElementById('ldp'); if(tag) tag.textContent = JSON.stringify(ld, null, 2);
}

// Deep link from collections filter
(function(){
  const url = new URL(window.location.href);
  const col = url.searchParams.get('collection');
  if(col && document.getElementById('collection')){
    document.getElementById('collection').value = col;
  }
})();
