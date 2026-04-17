'use strict';

// ===== MOBILE MENU =====
const menuToggle = document.getElementById('menuToggle');
const mobileNav = document.getElementById('mobileNav');

menuToggle.addEventListener('click', () => {
  mobileNav.classList.toggle('open');
});

mobileNav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileNav.classList.remove('open'));
});

// ===== SMOOTH SCROLL =====
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== QUICK LINKS =====
function handleQuickLink(el, name) {
  openModal(`
    <div style="text-align:center;padding:8px 0">
      <div style="font-size:3rem;margin-bottom:16px">🔒</div>
      <h3 style="font-size:1.3rem;color:var(--dark);margin-bottom:10px">Acceso requerido</h3>
      <p style="color:var(--gray-500);margin-bottom:24px">Para acceder a <strong>${name}</strong> necesitas iniciar sesión en tu cuenta Omnisalud.</p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn--primary" onclick="closeModal()">Iniciar sesión</button>
        <button class="btn btn--outline" onclick="closeModal()">Registrarme</button>
      </div>
    </div>
  `);
  return false;
}

// ===== STATUS TRACKER =====
const mockFolios = {
  'OMN-2024-00123': { label: 'Reembolso – Cirugía ambulatoria', step: 3 },
  'OMN-2024-00456': { label: 'Autorización – Resonancia magnética', step: 2 },
  'OMN-2024-00789': { label: 'Consulta de especialidad – Cardiología', step: 4 },
};

function checkStatus() {
  const val = document.getElementById('folioInput').value.trim().toUpperCase();
  const result = document.getElementById('trackerResult');
  const stepsEl = document.getElementById('trackerSteps');

  result.className = 'tracker-result';
  result.classList.remove('hidden');

  if (!val) {
    result.classList.add('error');
    result.textContent = '⚠️ Ingresa un número de folio válido.';
    stepsEl.style.display = 'none';
    return;
  }

  const data = mockFolios[val];

  if (!data) {
    result.classList.add('error');
    result.textContent = '❌ Folio no encontrado. Verifica el número e intenta de nuevo.';
    stepsEl.style.display = 'none';
    return;
  }

  result.classList.add('success');
  result.textContent = `✅ Folio encontrado: ${data.label}`;
  stepsEl.style.display = 'flex';

  ['step1','step2','step3','step4'].forEach((id, i) => {
    const el = document.getElementById(id);
    el.classList.remove('completed', 'active');
    if (i + 1 < data.step) el.classList.add('completed');
    if (i + 1 === data.step) el.classList.add('active');
  });
}

document.getElementById('folioInput').addEventListener('keydown', e => {
  if (e.key === 'Enter') checkStatus();
});

// ===== CONTACT FORM =====
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button[type="submit"]');
  const success = document.getElementById('formSuccess');

  btn.disabled = true;
  btn.textContent = 'Enviando...';

  setTimeout(() => {
    e.target.reset();
    btn.disabled = false;
    btn.textContent = 'Enviar mensaje';
    success.classList.remove('hidden');
    setTimeout(() => success.classList.add('hidden'), 6000);
  }, 1200);
}

// ===== FAQ ACCORDION =====
function toggleFaq(btn) {
  const answer = btn.nextElementSibling;
  const isOpen = btn.classList.contains('open');

  document.querySelectorAll('.faq-question.open').forEach(q => {
    q.classList.remove('open');
    q.nextElementSibling.classList.remove('open');
  });

  if (!isOpen) {
    btn.classList.add('open');
    answer.classList.add('open');
  }
}

// ===== MODAL =====
function openModal(html) {
  document.getElementById('modalContent').innerHTML = html;
  document.getElementById('modalOverlay').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
  document.body.style.overflow = '';
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
});

// ===== CHAT BUBBLE =====
function openChat() {
  document.querySelector('.chat-badge').style.display = 'none';
  openModal(`
    <div>
      <h3 style="font-size:1.2rem;color:var(--dark);margin-bottom:6px">Chat en vivo</h3>
      <p style="color:var(--gray-500);font-size:0.9rem;margin-bottom:20px">Un agente está disponible. Tiempo de espera estimado: <strong>2 minutos</strong>.</p>
      <div style="background:var(--gray-100);border-radius:8px;padding:16px;min-height:140px;margin-bottom:16px;font-size:0.88rem;color:var(--gray-500)">
        <div style="background:var(--primary-light);color:var(--primary-dark);padding:10px 14px;border-radius:8px 8px 8px 0;display:inline-block;max-width:80%;margin-bottom:8px">
          Hola, soy Ana de Omnisalud. ¿En qué puedo ayudarte hoy?
        </div>
      </div>
      <div style="display:flex;gap:8px">
        <input type="text" placeholder="Escribe tu mensaje..." style="flex:1;padding:10px 14px;border:2px solid var(--gray-300);border-radius:8px;font-size:0.9rem;font-family:inherit;outline:none" />
        <button class="btn btn--primary" style="flex-shrink:0">Enviar</button>
      </div>
    </div>
  `);
}

// ===== LOGIN / REGISTER MODALS =====
document.getElementById('btnLogin').addEventListener('click', () => {
  openModal(`
    <h3 style="font-size:1.3rem;color:var(--dark);margin-bottom:20px">Iniciar sesión</h3>
    <div class="form-group">
      <label>Número de póliza o correo</label>
      <input type="text" placeholder="OMN-000000 o tu@correo.com" />
    </div>
    <div class="form-group">
      <label>Contraseña</label>
      <input type="password" placeholder="••••••••" />
    </div>
    <button class="btn btn--primary btn--full" style="margin-top:8px" onclick="closeModal()">Ingresar</button>
    <p style="text-align:center;margin-top:14px;font-size:0.85rem;color:var(--gray-500)">
      ¿Olvidaste tu contraseña? <a href="#" style="color:var(--primary);font-weight:600">Recupérala aquí</a>
    </p>
  `);
});

document.getElementById('btnRegister').addEventListener('click', () => {
  openModal(`
    <h3 style="font-size:1.3rem;color:var(--dark);margin-bottom:20px">Crear cuenta</h3>
    <div class="form-group">
      <label>Nombre completo</label>
      <input type="text" placeholder="Tu nombre" />
    </div>
    <div class="form-group">
      <label>Número de póliza</label>
      <input type="text" placeholder="OMN-000000" />
    </div>
    <div class="form-group">
      <label>Correo electrónico</label>
      <input type="email" placeholder="tu@correo.com" />
    </div>
    <div class="form-group">
      <label>Contraseña</label>
      <input type="password" placeholder="Mínimo 8 caracteres" />
    </div>
    <button class="btn btn--primary btn--full" style="margin-top:8px" onclick="closeModal()">Registrarme</button>
  `);
});
