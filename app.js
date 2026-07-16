// ================================================================
//  CONFIGURACIÓN DE LA API
//  Cambia esta URL a la de tu servidor Node.js cuando lo despliegues
//  En desarrollo local: http://localhost:3000
//  En producción:       https://tu-dominio.com
// ================================================================
const API_BASE = 'http://localhost:3000/api';

// ═══════════════════════════════════════════════════════
// DATOS DEMO  (reemplazar con fetch() al API Node.js)
// ═══════════════════════════════════════════════════════
const DEMO_RESTAURANTS = [
  {
    id:1, nombre:'La Lumbre', categoria:'Mexicana',
    descripcion:'Cocina de autor con técnica de brasas e ingredientes de temporada.',
    emoji:'🔥', color:'#3D1A0A', rating:4.8, reviews:86, precio:'$$$',
    menu:{
      'Para comenzar':[
        {nombre:'Quesillo fundido',desc:'Hongo melena de león, trufa negra',precio:165},
        {nombre:'Esquites de autor',desc:'Elote azul, epazote, queso cotija',precio:120},
      ],
      'Del mar':[
        {nombre:'Pulpo a las brasas',desc:'Papas cambray, aioli de chipotle',precio:285},
        {nombre:'Ceviche tatemado',desc:'Camarón, robalo, aguachile negro',precio:210},
      ],
      'De la tierra':[
        {nombre:'Costilla de res 72h',desc:'Mole negro, papa morada confitada',precio:395},
        {nombre:'Lomo de puerco',desc:'Chile ancho, verdolagas, jicama',precio:310},
      ],
      'Postres':[
        {nombre:'Volcán de chocolate',desc:'Cacao 70%, helado de vainilla',precio:145},
        {nombre:'Tres leches de cajeta',desc:'Cajeta artesanal, nuez de castilla',precio:115},
      ],
    },
    resenas:[
      {autor:'Carmen V.',cal:5,texto:'Increíble experiencia. El pulpo a las brasas es de otro nivel.',fecha:'12 may 2025'},
      {autor:'Roberto M.',cal:5,texto:'Las costillas son perfectas. Ya llevo 4 visitas.',fecha:'20 may 2025'},
      {autor:'Sofía R.',cal:4,texto:'Muy buen ambiente. Solo le faltó rapidez en el servicio.',fecha:'28 may 2025'},
    ]
  },
  {
    id:2, nombre:'Trattoria Bella', categoria:'Italiana',
    descripcion:'Pasta artesanal, pizzas al horno de leña y vinos de importación.',
    emoji:'🍕', color:'#1A2A0A', rating:4.6, reviews:112, precio:'$$',
    menu:{
      'Antipasti':[
        {nombre:'Bruschetta al pomodoro',desc:'Pan tostado, jitomate, albahaca fresca',precio:95},
        {nombre:'Tabla de quesos',desc:'Selección italiana con mermelada',precio:185},
      ],
      'Pasta':[
        {nombre:'Spaghetti carbonara',desc:'Guanciale, yema de huevo, pecorino',precio:220},
        {nombre:'Penne all\'arrabbiata',desc:'Jitomate, ajo, chile, perejil',precio:195},
        {nombre:'Gnocchi al pesto',desc:'Pesto genovés, piñones, parmesano',precio:215},
      ],
      'Pizzas':[
        {nombre:'Margherita',desc:'Salsa de tomate, mozzarella, albahaca',precio:175},
        {nombre:'Quattro formaggi',desc:'Mozzarella, gorgonzola, parmesano, fontina',precio:210},
      ],
    },
    resenas:[
      {autor:'Andrea L.',cal:5,texto:'La mejor pasta de la ciudad, sin duda.',fecha:'5 jun 2025'},
      {autor:'Marco P.',cal:4,texto:'Pizza excelente, la carbonara también muy buena.',fecha:'10 jun 2025'},
    ]
  },
  {
    id:3, nombre:'Sabor del Pacífico', categoria:'Mariscos',
    descripcion:'Los mejores mariscos frescos con recetas tradicionales de la costa.',
    emoji:'🦐', color:'#0A1F2A', rating:4.7, reviews:74, precio:'$$',
    menu:{
      'Entradas':[
        {nombre:'Coctel de camarón',desc:'Camarón cocido, jitomate, aguacate, limón',precio:145},
        {nombre:'Ostiones al natural',desc:'Media docena con limón y salsa valentina',precio:130},
      ],
      'Platos fuertes':[
        {nombre:'Filete de robalo al vapor',desc:'Verduras al wok, salsa de soya',precio:265},
        {nombre:'Camarones al ajillo',desc:'Mantequilla, ajo, vino blanco',precio:245},
        {nombre:'Caldo de mariscos',desc:'Combinado con arroz y tortillas',precio:195},
      ],
    },
    resenas:[
      {autor:'Luis H.',cal:5,texto:'El coctel de camarón es el mejor que he probado.',fecha:'1 jun 2025'},
      {autor:'Fernanda Q.',cal:4,texto:'Muy fresco todo. Los ostiones espectaculares.',fecha:'8 jun 2025'},
    ]
  },
  {
    id:4, nombre:'Ramen Tokio', categoria:'Japonesa',
    descripcion:'Ramen auténtico con caldos preparados por 18 horas y toppings tradicionales.',
    emoji:'🍜', color:'#1A0A2A', rating:4.9, reviews:203, precio:'$$',
    menu:{
      'Ramen':[
        {nombre:'Tonkotsu',desc:'Caldo de hueso de cerdo, chashu, huevo ajitsuke',precio:175},
        {nombre:'Shoyu',desc:'Base de soya, nori, bambú, cebollín',precio:165},
        {nombre:'Miso',desc:'Pasta de miso, maíz, mantequilla',precio:170},
      ],
      'Entradas':[
        {nombre:'Gyoza (6 pzas)',desc:'Pollo y verduras, salsa ponzu',precio:115},
        {nombre:'Takoyaki (8 pzas)',desc:'Pulpo, mayonesa, salsa okonomi',precio:125},
      ],
      'Bebidas':[
        {nombre:'Matcha latte',desc:'Matcha ceremonial con leche de avena',precio:75},
        {nombre:'Limonada de yuzu',desc:'Yuzu fresco, agua mineral',precio:65},
      ],
    },
    resenas:[
      {autor:'Yuki T.',cal:5,texto:'El tonkotsu es auténtico, como en Japón.',fecha:'2 jun 2025'},
      {autor:'Diego M.',cal:5,texto:'Mejor ramen del país. El caldo tiene profundidad.',fecha:'9 jun 2025'},
      {autor:'Paola S.',cal:4,texto:'Riquísimo, solo hay fila de espera.',fecha:'11 jun 2025'},
    ]
  },
  {
    id:5, nombre:'El Asador', categoria:'Carnes',
    descripcion:'Cortes premium a las brasas con guarniciones artesanales.',
    emoji:'🥩', color:'#2A0A0A', rating:4.5, reviews:58, precio:'$$$',
    menu:{
      'Cortes':[
        {nombre:'Ribeye 400g',desc:'Madurado 21 días, con mantequilla de hierbas',precio:480},
        {nombre:'New York 300g',desc:'A término, con chimichurri',precio:395},
        {nombre:'Arrachera marinada',desc:'Con guacamole y tortillas',precio:295},
      ],
      'Guarniciones':[
        {nombre:'Papas al horno',desc:'Con crema, cebollín y tocino',precio:85},
        {nombre:'Espárragos a la parrilla',desc:'Con vinagreta de mostaza',precio:95},
      ],
    },
    resenas:[
      {autor:'Gerardo F.',cal:5,texto:'El ribeye perfecto. El punto de cocción impecable.',fecha:'4 jun 2025'},
      {autor:'Mónica A.',cal:4,texto:'Muy buena carne, las guarniciones también.',fecha:'7 jun 2025'},
    ]
  },
  {
    id:6, nombre:'Verde & Fresco', categoria:'Vegetariana',
    descripcion:'Cocina plant-based con ingredientes orgánicos de productores locales.',
    emoji:'🥗', color:'#0A2A10', rating:4.4, reviews:41, precio:'$',
    menu:{
      'Ensaladas':[
        {nombre:'Buddha bowl',desc:'Quinoa, aguacate, garbanzos, tahini',precio:145},
        {nombre:'Ensalada griega',desc:'Pepino, aceitunas, feta, orégano',precio:115},
      ],
      'Platos calientes':[
        {nombre:'Curry de lentejas',desc:'Coco, espinacas, pan naan',precio:155},
        {nombre:'Pasta de espelta',desc:'Pesto de rúcula, piñones, tomate cherry',precio:165},
      ],
      'Jugos y smoothies':[
        {nombre:'Green detox',desc:'Espinaca, pepino, piña, jengibre',precio:75},
        {nombre:'Smoothie de berries',desc:'Fresa, mora azul, chía, leche de almendra',precio:85},
      ],
    },
    resenas:[
      {autor:'Valeria C.',cal:5,texto:'El buddha bowl es mi favorito. Fresco y nutritivo.',fecha:'3 jun 2025'},
      {autor:'Tomás R.',cal:4,texto:'Buenas opciones plant-based, porciones generosas.',fecha:'6 jun 2025'},
    ]
  },
];

const CATEGORIAS = ['Todas','Mexicana','Italiana','Mariscos','Japonesa','Carnes','Vegetariana'];

// ═══════════════════════════════════════════════════════
// ESTADO
// ═══════════════════════════════════════════════════════
let currentUser   = null;
let currentRestId = null;
let activeMenuCat = null;
let selectedStar  = 0;
let activeFilter  = 'Todas';

// Reviews locales (simulando persistencia)
let localReviews  = {};   // { restaurantId: [{...}] }

// ═══════════════════════════════════════════════════════
// NAVEGACIÓN
// ═══════════════════════════════════════════════════════
function showPage(name) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const page = document.getElementById('page-' + name);
  if (page) page.classList.add('active');
  window.scrollTo(0, 0);
  if (name === 'home')        renderFeatured();
  if (name === 'restaurants') renderRestaurantList();
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ═══════════════════════════════════════════════════════
// AUTH (simulado — conectar a /api/auth con Node.js)
// ═══════════════════════════════════════════════════════
const FAKE_USERS = [
  { email:'demo@demo.com', password:'123456', nombre:'Usuario Demo' }
];

async function login() {
  const email = document.getElementById('loginEmail').value.trim();
  const pass  = document.getElementById('loginPassword').value;
  const msg   = document.getElementById('loginMsg');

  if (!email || !pass) { msg.textContent = 'Completa todos los campos.'; return; }

  try {
    // Llamada real al backend Node.js
    const res  = await fetch(`${API_BASE}/auth/login`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ email, password: pass }),
    });
    const data = await res.json();

    if (!res.ok) { msg.textContent = data.error || 'Error al iniciar sesión.'; return; }

    // Guardamos el token JWT en localStorage para usarlo en peticiones futuras
    localStorage.setItem('token', data.token);
    setUser(data.usuario);
    msg.className = 'auth-msg ok';
    msg.textContent = '¡Bienvenido/a!';
    setTimeout(() => showPage('restaurants'), 700);
  } catch (err) {
    msg.textContent = 'No se pudo conectar con el servidor.';
  }
}

async function register() {
  const nombre = document.getElementById('regName').value.trim();
  const email  = document.getElementById('regEmail').value.trim();
  const pass   = document.getElementById('regPassword').value;
  const msg    = document.getElementById('regMsg');

  if (!nombre || !email || !pass) { msg.textContent = 'Completa todos los campos.'; return; }
  if (pass.length < 6)            { msg.textContent = 'La contraseña debe tener al menos 6 caracteres.'; return; }

  try {
    const res  = await fetch(`${API_BASE}/auth/register`, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ nombre, email, password: pass }),
    });
    const data = await res.json();

    if (!res.ok) { msg.textContent = data.error || 'Error al registrarse.'; return; }

    localStorage.setItem('token', data.token);
    setUser(data.usuario);
    msg.className = 'auth-msg ok';
    msg.textContent = '¡Cuenta creada exitosamente!';
    setTimeout(() => showPage('restaurants'), 700);
  } catch (err) {
    msg.textContent = 'No se pudo conectar con el servidor.';
  }
}

function setUser(user) {
  currentUser = user;
  document.getElementById('navUser').textContent    = user.nombre;
  document.getElementById('navUser').classList.remove('hidden');
  document.getElementById('navLogin').classList.add('hidden');
  document.getElementById('navRegister').classList.add('hidden');
  document.getElementById('navLogout').classList.remove('hidden');

  // Si el usuario es admin, mostramos el link al panel de administración
  if (user.rol === 'admin' && typeof mostrarNavAdmin === 'function') {
    mostrarNavAdmin();
  }
}

function logout() {
  currentUser = null;
  localStorage.removeItem('token'); // Eliminamos el token al cerrar sesión
  document.getElementById('navUser').classList.add('hidden');
  document.getElementById('navLogin').classList.remove('hidden');
  document.getElementById('navRegister').classList.remove('hidden');
  document.getElementById('navLogout').classList.add('hidden');

  // Ocultamos el link de admin si existe
  if (typeof ocultarNavAdmin === 'function') ocultarNavAdmin();
  showPage('home');
}

// ═══════════════════════════════════════════════════════
// HOME — FEATURED
// ═══════════════════════════════════════════════════════
function renderFeatured() {
  const grid = document.getElementById('featuredGrid');
  const top  = DEMO_RESTAURANTS.slice(0, 3);
  grid.innerHTML = top.map(r => restaurantCard(r)).join('');
}

// ═══════════════════════════════════════════════════════
// LISTADO
// ═══════════════════════════════════════════════════════
function renderRestaurantList() {
  // Chips
  const chips = document.getElementById('filterChips');
  chips.innerHTML = CATEGORIAS.map(c =>
    `<button class="chip ${c === activeFilter ? 'active' : ''}" onclick="setFilter('${c}')">${c}</button>`
  ).join('');

  applyFilter();
}

function setFilter(cat) {
  activeFilter = cat;
  document.querySelectorAll('.chip').forEach(c => c.classList.toggle('active', c.textContent === cat));
  applyFilter();
}

function applyFilter() {
  const q   = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const cat = activeFilter;
  const list = DEMO_RESTAURANTS.filter(r => {
    const matchCat  = cat === 'Todas' || r.categoria === cat;
    const matchQ    = !q || r.nombre.toLowerCase().includes(q) || r.categoria.toLowerCase().includes(q);
    return matchCat && matchQ;
  });
  document.getElementById('restaurantGrid').innerHTML =
    list.length ? list.map(r => restaurantCard(r)).join('') :
    '<p style="color:var(--muted);padding:2rem 0">No se encontraron restaurantes.</p>';
}

function filterRestaurants() { applyFilter(); }

// ═══════════════════════════════════════════════════════
// CARD TEMPLATE
// ═══════════════════════════════════════════════════════
function restaurantCard(r) {
  const stars = starsHtml(r.rating);
  return `
    <div class="rest-card" onclick="openRestaurant(${r.id})">
      <div class="rest-card-img" style="background:${r.color}20">${r.emoji}</div>
      <div class="rest-card-body">
        <p class="rest-card-cat">${r.categoria}</p>
        <p class="rest-card-name">${r.nombre}</p>
        <p class="rest-card-desc">${r.descripcion}</p>
        <div class="rest-card-foot">
          <span>${stars}<span class="rating-sm">${r.rating}</span>
            <span class="reviews-count"> (${totalReviews(r.id)} reseñas)</span>
          </span>
          <span class="price-range">${r.precio}</span>
        </div>
      </div>
    </div>`;
}

function starsHtml(rating) {
  const full  = Math.floor(rating);
  const half  = rating - full >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return `<span class="stars-sm">${'★'.repeat(full)}${'⯨'.repeat(half)}${'☆'.repeat(empty)}</span>`;
}

function totalReviews(id) {
  const base  = DEMO_RESTAURANTS.find(r => r.id === id)?.resenas.length || 0;
  const local = (localReviews[id] || []).length;
  return base + local;
}

// ═══════════════════════════════════════════════════════
// DETALLE
// ═══════════════════════════════════════════════════════
function openRestaurant(id) {
  const r = DEMO_RESTAURANTS.find(x => x.id === id);
  if (!r) return;
  currentRestId = id;

  // Hero
  document.getElementById('detailHero').style.background = r.color;
  document.getElementById('detailName').textContent  = r.nombre;
  document.getElementById('detailDesc').textContent  = r.descripcion;
  document.getElementById('detailBadges').innerHTML  =
    `<span class="badge">${r.categoria}</span><span class="badge">${r.precio}</span>`;

  const allRevs = [...r.resenas, ...(localReviews[id] || [])];
  const avg     = allRevs.length
    ? (allRevs.reduce((s, x) => s + x.cal, 0) / allRevs.length).toFixed(1)
    : r.rating;
  document.getElementById('detailRating').textContent = avg;
  document.getElementById('detailStars').innerHTML   = starsHtml(+avg);
  document.getElementById('detailCount').textContent = `${allRevs.length} reseñas`;

  // Menú
  const cats = Object.keys(r.menu);
  activeMenuCat = cats[0];
  renderMenuTabs(r, cats);
  renderMenuItems(r, activeMenuCat);

  // Reseñas
  renderReviewForm();
  renderReviews(id);

  showPage('detail');
}

function renderMenuTabs(r, cats) {
  document.getElementById('menuTabs').innerHTML = cats.map(c =>
    `<button class="menu-tab ${c === activeMenuCat ? 'active' : ''}"
             onclick="switchMenuCat(${r.id},'${c}')">${c}</button>`
  ).join('');
}

function switchMenuCat(id, cat) {
  activeMenuCat = cat;
  document.querySelectorAll('.menu-tab').forEach(t =>
    t.classList.toggle('active', t.textContent === cat));
  const r = DEMO_RESTAURANTS.find(x => x.id === id);
  renderMenuItems(r, cat);
}

function renderMenuItems(r, cat) {
  const items = r.menu[cat] || [];
  document.getElementById('menuList').innerHTML = items.map(item => `
    <div class="menu-item">
      <div class="menu-item-info">
        <p class="menu-item-name">${item.nombre}</p>
        <p class="menu-item-desc">${item.desc}</p>
      </div>
      <span class="menu-item-price">$${item.precio}</span>
    </div>`).join('');
}

// ─── Reseñas ──────────────────────────────────────────
function renderReviewForm() {
  const wrap = document.getElementById('reviewFormWrap');
  if (!currentUser) {
    wrap.innerHTML = `
      <div style="background:var(--bg2);border:1px solid var(--border);border-radius:var(--r-md);padding:1rem;margin-bottom:1rem;text-align:center">
        <p style="font-size:13px;color:var(--mid);margin-bottom:.6rem">¿Quieres dejar una reseña?</p>
        <button class="btn-sm" onclick="showPage('login')">Iniciar sesión</button>
      </div>`;
    return;
  }
  selectedStar = 0;
  wrap.innerHTML = `
    <div class="review-form">
      <h3>Tu reseña como ${currentUser.nombre}</h3>
      <div class="star-row" id="starRow">
        ${[1,2,3,4,5].map(n =>
          `<button class="star-btn" data-val="${n}" onclick="setStar(${n})">★</button>`
        ).join('')}
      </div>
      <div class="form-group">
        <textarea id="reviewText" rows="3" placeholder="Cuéntanos tu experiencia…"></textarea>
      </div>
      <button class="btn-sm" onclick="submitReview()">Publicar reseña</button>
      <p id="reviewMsg" style="font-size:13px;color:var(--red);margin-top:.5rem;min-height:16px"></p>
    </div>`;
}

function setStar(n) {
  selectedStar = n;
  document.querySelectorAll('.star-btn').forEach(b =>
    b.classList.toggle('on', +b.dataset.val <= n));
}

function submitReview() {
  const text = document.getElementById('reviewText').value.trim();
  const msg  = document.getElementById('reviewMsg');
  if (!selectedStar)  { msg.textContent = 'Selecciona una calificación.'; return; }
  if (text.length < 10) { msg.textContent = 'Escribe al menos 10 caracteres.'; return; }

  const now = new Date().toLocaleDateString('es-MX',{day:'numeric',month:'short',year:'numeric'});
  if (!localReviews[currentRestId]) localReviews[currentRestId] = [];
  localReviews[currentRestId].unshift({ autor: currentUser.nombre, cal: selectedStar, texto: text, fecha: now });

  // Actualizar contadores
  const allRevs = [...DEMO_RESTAURANTS.find(r => r.id === currentRestId).resenas, ...localReviews[currentRestId]];
  const avg = (allRevs.reduce((s,x) => s + x.cal, 0) / allRevs.length).toFixed(1);
  document.getElementById('detailRating').textContent = avg;
  document.getElementById('detailStars').innerHTML   = starsHtml(+avg);
  document.getElementById('detailCount').textContent = `${allRevs.length} reseñas`;

  renderReviewForm();
  renderReviews(currentRestId);
}

function renderReviews(id) {
  const r     = DEMO_RESTAURANTS.find(x => x.id === id);
  const all   = [...(localReviews[id] || []), ...r.resenas];
  document.getElementById('reviewsStack').innerHTML = all.map(rv => `
    <div class="review-card">
      <div class="review-head">
        <span class="review-author">${escHtml(rv.autor)}</span>
        <span class="review-stars">${'★'.repeat(rv.cal)}${'☆'.repeat(5 - rv.cal)}</span>
      </div>
      <p class="review-date">${rv.fecha}</p>
      <p class="review-text">${escHtml(rv.texto)}</p>
    </div>`).join('');
}

// ─── Utils ────────────────────────────────────────────
function escHtml(s) {
  return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

// ═══════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
});
const slides=document.querySelectorAll(".slide");

let current=0;

setInterval(()=>{

slides[current].classList.remove("active");

current++;

if(current>=slides.length){

current=0;

}

slides[current].classList.add("active");

},5000);
function filterCategory(category){

    document.getElementById("searchInput").value = category;

    filterRestaurants();

    showPage("restaurants");

}
const tips=[

{
title:"🍷 Maridaje perfecto",
text:"Las carnes rojas combinan mejor con vino tinto."
},

{
title:"🍕 Pizza",
text:"La pizza se disfruta mejor acompañada con refresco o cerveza artesanal."
},

{
title:"🍣 Sushi",
text:"El sushi combina perfectamente con té verde o sake."
},

{
title:"🌮 Tacos",
text:"Los tacos al pastor resaltan su sabor con agua fresca de jamaica."
},

{
title:"🍔 Hamburguesas",
text:"Las hamburguesas artesanales se acompañan muy bien con papas gajo."
},

{
title:"🥗 Ensaladas",
text:"Un aderezo ligero permite conservar mejor el sabor de los vegetales."
}

];

const randomTip=tips[Math.floor(Math.random()*tips.length)];

document.getElementById("tipTitle").textContent=randomTip.title;

document.getElementById("tipText").textContent=randomTip.text;

const recommendations=[

{

chef:"🍷 Maridaje perfecto",

text:"Las carnes rojas resaltan mucho más su sabor cuando se acompañan con vino tinto y vegetales asados.",

good:[
"🥩 Carne Premium",
"🍷 Vino Tinto",
"🥔 Puré de Papa"
],

bad:[
"🥩 Carne Premium",
"🥛 Leche",
"🍍 Piña"
]

},

{

chef:"🍕 Pizza Artesanal",

text:"Agregar aceite de oliva y orégano fresco potencia considerablemente el sabor de una pizza recién horneada.",

good:[
"🍕 Pizza",
"🥤 Refresco",
"🍰 Cheesecake"
],

bad:[
"🍕 Pizza",
"🍵 Té Verde",
"🥛 Leche"
]

},

{

chef:"🍣 Sushi",

text:"El sushi tradicional debe acompañarse con jengibre encurtido y té verde para limpiar el paladar.",

good:[
"🍣 Sushi",
"🍵 Té Verde",
"🍡 Mochi"
],

bad:[
"🍣 Sushi",
"🥛 Leche",
"🍔 Hamburguesa"
]

},

{

chef:"🌮 Tacos",

text:"Los tacos al pastor combinan perfectamente con agua fresca de jamaica y limón natural.",

good:[
"🌮 Tacos",
"🥤 Jamaica",
"🍮 Flan"
],

bad:[
"🌮 Tacos",
"🍫 Chocolate",
"🥛 Leche"
]

}

];

const rec=recommendations[Math.floor(Math.random()*recommendations.length)];

document.getElementById("chefTitle").textContent=rec.chef;

document.getElementById("chefText").textContent=rec.text;

const good=document.getElementById("goodCombo");

good.innerHTML="";

rec.good.forEach(item=>{

good.innerHTML+=`

<div class="combo-item">

✔ ${item}

</div>

`;

});

const bad=document.getElementById("badCombo");

bad.innerHTML="";

rec.bad.forEach(item=>{

bad.innerHTML+=`

<div class="combo-item">

✖ ${item}

</div>

`;

});
