// ================================================================
//  admin.js — Panel de Administrador
//
//  Este archivo maneja toda la lógica del panel admin:
//  - Listar, crear, editar y deshabilitar restaurantes
//  - Listar, crear, editar y deshabilitar platillos
//
//  IMPORTANTE: Todas las operaciones de escritura (POST, PUT, DELETE)
//  envían el token JWT en el header Authorization para que el backend
//  verifique que el usuario tiene rol "admin".
// ================================================================

// ----------------------------------------------------------------
//  HELPERS — Funciones auxiliares reutilizables
// ----------------------------------------------------------------

// Construye los headers para peticiones autenticadas
function authHeaders() {
  const token = localStorage.getItem('token'); // Token guardado al hacer login
  return {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`         // El backend lo verifica con JWT
  };
}

// Muestra u oculta un modal
function cerrarModal(id) {
  document.getElementById(id).classList.add('hidden');
}
function abrirModal(id) {
  document.getElementById(id).classList.remove('hidden');
}

// Alterna entre las secciones del panel admin
function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab').forEach((t, i) => {
    t.classList.toggle('active', t.textContent.toLowerCase().includes(tab));
  });
  document.getElementById('admin-restaurantes').classList.toggle('hidden', tab !== 'restaurantes');
  document.getElementById('admin-platillos').classList.toggle('hidden', tab !== 'platillos');

  if (tab === 'platillos') cargarSelectorRestaurantes();
}

// ================================================================
//  MÓDULO: RESTAURANTES
// ================================================================

// ----------------------------------------------------------------
//  Carga y muestra la tabla de restaurantes
// ----------------------------------------------------------------
async function cargarRestaurantesAdmin() {
  const container = document.getElementById('adminRestList');
  container.innerHTML = '<p style="color:var(--muted);font-size:14px;padding:1rem 0">Cargando…</p>';

  try {
    // Llamada GET al backend — no requiere token (ruta pública)
    const res  = await fetch(`${API_BASE}/restaurantes`);
    const data = await res.json();

    if (!data.length) {
      container.innerHTML = '<p style="color:var(--muted);font-size:14px;padding:1rem 0">No hay restaurantes.</p>';
      return;
    }

    // Construimos la tabla HTML
    container.innerHTML = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Calif.</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${data.map(r => `
            <tr>
              <td><strong>${r.nombre}</strong></td>
              <td>${r.categoria}</td>
              <td>${r.precio_rango}</td>
              <td>${r.promedio ? `⭐ ${r.promedio} (${r.total_resenas})` : '—'}</td>
              <td><span class="${r.activo ? 'tag-active' : 'tag-inactive'}">${r.activo ? 'Activo' : 'Inactivo'}</span></td>
              <td>
                <div class="actions-cell">
                  <button class="btn-sm" onclick="editarRestaurante(${r.id})">Editar</button>
                  <button class="btn-sm btn-sm-ghost" onclick="deshabilitarRestaurante(${r.id},'${r.nombre}')">Deshabilitar</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>`;

  } catch (err) {
    container.innerHTML = '<p style="color:var(--red);font-size:14px">Error al cargar. ¿Está corriendo el backend?</p>';
  }
}

// ----------------------------------------------------------------
//  Abre el modal en modo "nuevo restaurante"
// ----------------------------------------------------------------
function abrirModalRestaurante() {
  // Limpiamos el formulario
  document.getElementById('restId').value       = '';
  document.getElementById('restNombre').value   = '';
  document.getElementById('restDesc').value     = '';
  document.getElementById('restEmoji').value    = '';
  document.getElementById('restColor').value    = '#1A2A3A';
  document.getElementById('restTel').value      = '';
  document.getElementById('restDir').value      = '';
  document.getElementById('restErr').textContent = '';
  document.getElementById('modalRestTitulo').textContent = 'Nuevo restaurante';

  abrirModal('modalRestaurante');
}

// ----------------------------------------------------------------
//  Carga los datos de un restaurante al modal para editarlo
// ----------------------------------------------------------------
async function editarRestaurante(id) {
  try {
    const res  = await fetch(`${API_BASE}/restaurantes/${id}`);
    const data = await res.json();

    // Llenamos el formulario con los datos existentes
    document.getElementById('restId').value         = data.id;
    document.getElementById('restNombre').value     = data.nombre;
    document.getElementById('restCategoria').value  = data.categoria;
    document.getElementById('restDesc').value       = data.descripcion || '';
    document.getElementById('restEmoji').value      = data.emoji || '';
    document.getElementById('restColor').value      = data.color || '#1A2A3A';
    document.getElementById('restPrecio').value     = data.precio_rango;
    document.getElementById('restTel').value        = data.telefono || '';
    document.getElementById('restDir').value        = data.direccion || '';
    document.getElementById('restErr').textContent  = '';
    document.getElementById('modalRestTitulo').textContent = 'Editar restaurante';

    abrirModal('modalRestaurante');
  } catch (err) {
    alert('Error al cargar el restaurante.');
  }
}

// ----------------------------------------------------------------
//  Guarda (crea o actualiza) un restaurante
//  Detecta si es nuevo (sin id) o edición (con id)
// ----------------------------------------------------------------
async function guardarRestaurante() {
  const id      = document.getElementById('restId').value;
  const nombre  = document.getElementById('restNombre').value.trim();
  const errEl   = document.getElementById('restErr');

  if (!nombre) { errEl.textContent = 'El nombre es obligatorio.'; return; }

  // Construimos el objeto a enviar
  const body = {
    nombre,
    categoria:   document.getElementById('restCategoria').value,
    descripcion: document.getElementById('restDesc').value.trim(),
    emoji:       document.getElementById('restEmoji').value.trim(),
    color:       document.getElementById('restColor').value,
    precio_rango:document.getElementById('restPrecio').value,
    telefono:    document.getElementById('restTel').value.trim(),
    direccion:   document.getElementById('restDir').value.trim(),
  };

  try {
    // Si tiene id → PUT (actualizar), si no → POST (crear)
    const url    = id ? `${API_BASE}/restaurantes/${id}` : `${API_BASE}/restaurantes`;
    const method = id ? 'PUT' : 'POST';

    const res  = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(body) });
    const data = await res.json();

    if (!res.ok) { errEl.textContent = data.error || 'Error al guardar.'; return; }

    cerrarModal('modalRestaurante');
    cargarRestaurantesAdmin(); // Refrescamos la tabla
  } catch (err) {
    errEl.textContent = 'Error de conexión con el servidor.';
  }
}

// ----------------------------------------------------------------
//  Deshabilita un restaurante (soft delete)
// ----------------------------------------------------------------
async function deshabilitarRestaurante(id, nombre) {
  if (!confirm(`¿Deshabilitar "${nombre}"? Ya no aparecerá en el listado público.`)) return;

  try {
    const res = await fetch(`${API_BASE}/restaurantes/${id}`, {
      method:  'DELETE',
      headers: authHeaders(),
    });

    if (res.ok) cargarRestaurantesAdmin();
    else alert('No se pudo deshabilitar.');
  } catch (err) {
    alert('Error de conexión.');
  }
}

// ================================================================
//  MÓDULO: PLATILLOS
// ================================================================

let categoriasPorRestaurante = {}; // Caché de categorías por restaurante

// ----------------------------------------------------------------
//  Llena el selector de restaurantes en la sección de platillos
// ----------------------------------------------------------------
async function cargarSelectorRestaurantes() {
  try {
    const res   = await fetch(`${API_BASE}/restaurantes`);
    const lista = await res.json();
    const sel   = document.getElementById('adminRestSelect');

    sel.innerHTML = '<option value="">— Selecciona restaurante —</option>' +
      lista.map(r => `<option value="${r.id}">${r.nombre}</option>`).join('');
  } catch (err) {
    console.error('Error al cargar selector de restaurantes');
  }
}

// ----------------------------------------------------------------
//  Carga los platillos del restaurante seleccionado
// ----------------------------------------------------------------
async function cargarPlatillosAdmin() {
  const restId    = document.getElementById('adminRestSelect').value;
  const container = document.getElementById('adminPlatList');

  if (!restId) { container.innerHTML = ''; return; }

  container.innerHTML = '<p style="color:var(--muted);font-size:14px;padding:1rem 0">Cargando…</p>';

  try {
    // Cargamos platillos con su categoría de menú
    const res  = await fetch(`${API_BASE}/platillos?restaurante_id=${restId}`);
    const data = await res.json();

    // También cargamos las categorías para el modal de nuevo platillo
    const catRes  = await fetch(`${API_BASE}/platillos/categorias/${restId}`, { headers: authHeaders() });
    const catData = await catRes.json();
    categoriasPorRestaurante[restId] = catData;

    if (!data.length) {
      container.innerHTML = '<p style="color:var(--muted);font-size:14px;padding:1rem 0">Este restaurante no tiene platillos aún.</p>';
      return;
    }

    container.innerHTML = `
      <table class="admin-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Categoría</th>
            <th>Precio</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          ${data.map(p => `
            <tr>
              <td><strong>${p.nombre}</strong><br><span style="font-size:12px;color:var(--muted)">${p.descripcion || ''}</span></td>
              <td>${p.categoria}</td>
              <td>$${Number(p.precio).toFixed(0)}</td>
              <td><span class="${p.disponible ? 'tag-active' : 'tag-inactive'}">${p.disponible ? 'Disponible' : 'Oculto'}</span></td>
              <td>
                <div class="actions-cell">
                  <button class="btn-sm" onclick="editarPlatillo(${p.id})">Editar</button>
                  <button class="btn-sm btn-sm-ghost" onclick="deshabilitarPlatillo(${p.id},'${p.nombre}')">Ocultar</button>
                </div>
              </td>
            </tr>
          `).join('')}
        </tbody>
      </table>`;

  } catch (err) {
    container.innerHTML = '<p style="color:var(--red);font-size:14px">Error al cargar platillos.</p>';
  }
}

// ----------------------------------------------------------------
//  Abre el modal para agregar un nuevo platillo
// ----------------------------------------------------------------
function abrirModalPlatillo() {
  const restId = document.getElementById('adminRestSelect').value;
  if (!restId) { alert('Selecciona un restaurante primero.'); return; }

  document.getElementById('platId').value       = '';
  document.getElementById('platNombre').value   = '';
  document.getElementById('platDesc').value     = '';
  document.getElementById('platPrecio').value   = '';
  document.getElementById('platErr').textContent = '';
  document.getElementById('modalPlatTitulo').textContent = 'Nuevo platillo';

  // Llenamos el select de categorías
  llenarSelectCategorias(restId);
  abrirModal('modalPlatillo');
}

// Llena el selector de categorías del menú
function llenarSelectCategorias(restId) {
  const cats = categoriasPorRestaurante[restId] || [];
  const sel  = document.getElementById('platCategoria');
  sel.innerHTML = cats.length
    ? cats.map(c => `<option value="${c.id}">${c.nombre}</option>`).join('')
    : '<option value="">— Sin categorías —</option>';
}

// ----------------------------------------------------------------
//  Carga los datos de un platillo para editarlo
// ----------------------------------------------------------------
async function editarPlatillo(id) {
  const restId = document.getElementById('adminRestSelect').value;

  try {
    // Buscamos el platillo en los datos ya cargados
    const res  = await fetch(`${API_BASE}/platillos?restaurante_id=${restId}`);
    const data = await res.json();
    const plat = data.find(p => p.id === id);
    if (!plat) { alert('Platillo no encontrado.'); return; }

    document.getElementById('platId').value      = plat.id;
    document.getElementById('platNombre').value  = plat.nombre;
    document.getElementById('platDesc').value    = plat.descripcion || '';
    document.getElementById('platPrecio').value  = plat.precio;
    document.getElementById('platErr').textContent = '';
    document.getElementById('modalPlatTitulo').textContent = 'Editar platillo';

    llenarSelectCategorias(restId);
    abrirModal('modalPlatillo');
  } catch (err) {
    alert('Error al cargar el platillo.');
  }
}

// ----------------------------------------------------------------
//  Guarda (crea o edita) un platillo
// ----------------------------------------------------------------
async function guardarPlatillo() {
  const id      = document.getElementById('platId').value;
  const restId  = document.getElementById('adminRestSelect').value;
  const nombre  = document.getElementById('platNombre').value.trim();
  const precio  = document.getElementById('platPrecio').value;
  const catId   = document.getElementById('platCategoria').value;
  const errEl   = document.getElementById('platErr');

  if (!nombre)  { errEl.textContent = 'El nombre es obligatorio.'; return; }
  if (!precio)  { errEl.textContent = 'El precio es obligatorio.'; return; }
  if (!catId)   { errEl.textContent = 'Selecciona una categoría.'; return; }

  const body = {
    nombre,
    descripcion:    document.getElementById('platDesc').value.trim(),
    precio:         parseFloat(precio),
    categoria_id:   parseInt(catId),
    restaurante_id: parseInt(restId),
    disponible:     true,
  };

  try {
    const url    = id ? `${API_BASE}/platillos/${id}` : `${API_BASE}/platillos`;
    const method = id ? 'PUT' : 'POST';

    const res  = await fetch(url, { method, headers: authHeaders(), body: JSON.stringify(body) });
    const data = await res.json();

    if (!res.ok) { errEl.textContent = data.error || 'Error al guardar.'; return; }

    cerrarModal('modalPlatillo');
    cargarPlatillosAdmin(); // Refrescamos la tabla
  } catch (err) {
    errEl.textContent = 'Error de conexión.';
  }
}

// ----------------------------------------------------------------
//  Deshabilita (oculta) un platillo
// ----------------------------------------------------------------
async function deshabilitarPlatillo(id, nombre) {
  if (!confirm(`¿Ocultar "${nombre}" del menú?`)) return;

  try {
    const res = await fetch(`${API_BASE}/platillos/${id}`, {
      method:  'DELETE',
      headers: authHeaders(),
    });
    if (res.ok) cargarPlatillosAdmin();
    else alert('No se pudo ocultar el platillo.');
  } catch (err) {
    alert('Error de conexión.');
  }
}

// ================================================================
//  INTEGRACIÓN CON app.js
//  Estas funciones se llaman desde app.js cuando detecta rol admin
// ================================================================

// Muestra el link al panel admin en el nav (llamado desde app.js)
function mostrarNavAdmin() {
  const links = document.getElementById('navLinks');
  if (!document.getElementById('navAdmin')) {
    const btn = document.createElement('a');
    btn.id        = 'navAdmin';
    btn.textContent = 'Admin';
    btn.style.cssText = 'color:var(--red);font-weight:600;cursor:pointer';
    btn.onclick   = () => {
      showPage('admin');
      cargarRestaurantesAdmin();
    };
    // Insertar antes del botón de cerrar sesión
    const logout = document.getElementById('navLogout');
    links.insertBefore(btn, logout);
  }
}

// Limpia el link de admin del nav al cerrar sesión
function ocultarNavAdmin() {
  const btn = document.getElementById('navAdmin');
  if (btn) btn.remove();
}
