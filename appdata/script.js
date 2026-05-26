// ─── Active nav link ───────────────────────────────
(function () {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav ul li a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
})();

// ─── Modal helpers ─────────────────────────────────
const overlay = document.getElementById('modalOverlay');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

function closeModal() {
  overlay.classList.remove('active');
  modalBody.innerHTML = '';
}

if (overlay) {
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

// ─── Show prikaz (txt) ─────────────────────────────
window.showPrikaz = function (num) {
  const title = typeof num === 'string' && isNaN(num)
    ? num.toUpperCase()
    : `ZADATAK ${num}`;
  modalTitle.textContent = title;
  modalBody.innerHTML = '<p class="modal-loading">Učitavanje...</p>';
  overlay.classList.add('active');

  const file = typeof num === 'string' && isNaN(num)
    ? `appdata/prikaz/${num}.txt`
    : `appdata/prikaz/${num}.txt`;

  fetch(file)
    .then(r => {
      if (!r.ok) throw new Error('Fajl nije pronađen');
      return r.text();
    })
    .then(text => {
      modalBody.innerHTML = `<pre>${escapeHtml(text)}</pre>`;
    })
    .catch(() => {
      modalBody.innerHTML = `<p class="modal-loading" style="color:#ff7043">Fajl <code>appdata/prikaz/${num}.txt</code> nije pronađen.</p>`;
    });
};

// ─── Show dokaz (image) ────────────────────────────
window.showDokaz = function (num) {
  const title = typeof num === 'string' && isNaN(num)
    ? `DOKAZ – ${num.toUpperCase()}`
    : `DOKAZ – ZADATAK ${num}`;
  modalTitle.textContent = title;
  modalBody.innerHTML = '<p class="modal-loading">Učitavanje slike...</p>';
  overlay.classList.add('active');

  const file = typeof num === 'string' && isNaN(num)
    ? `appdata/dokaz/${num}.jpg`
    : `appdata/dokaz/${num}.jpg`;

  const img = new Image();
  img.onload = () => {
    modalBody.innerHTML = '';
    modalBody.appendChild(img);
  };
  img.onerror = () => {
    modalBody.innerHTML = `<p class="modal-loading" style="color:#ff7043">Slika <code>appdata/dokaz/${num}.jpg</code> nije pronađena.</p>`;
  };
  img.src = file;
  img.alt = title;
};

function escapeHtml(str) {
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}
