/* ============================================================
   PARANORMAL DETECTIVE AGENCY — main.js
   ============================================================ */

/* ─── Active nav detection ─── */
function setActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.top-nav nav a, .sidebar-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === current) link.classList.add('active');
  });
}

/* ─── Hint Modal ─── */
const hintData = [
  {
    num: '1 / 3',
    title: 'Kijk naar de symbolen',
    text: 'Elk symbool in het bericht staat voor een letter. Begin met de eerste rij.',
    img: 'images/foto-cipher.png'
  },
  {
    num: '2 / 3',
    title: 'De watertoren',
    text: 'Het antwoord heeft te maken met de symbolen op de watertoren van Gravity Falls.',
    img: 'images/foto-watertoren.png'
  },
  {
    num: '3 / 3',
    title: 'Denk aan het nummer',
    text: 'Het getal in het antwoord is hetzelfde als het getal dat Dipper altijd ziet.',
    img: 'images/foto-symbool.png'
  }
];
let currentHint = 0;

function openHintModal() {
  const modal = document.getElementById('hintModal');
  if (!modal) return;
  currentHint = 0;
  renderHint();
  modal.classList.add('is-open');
  document.body.style.overflow = 'hidden';
}

function closeHintModal() {
  const modal = document.getElementById('hintModal');
  if (!modal) return;
  modal.classList.remove('is-open');
  document.body.style.overflow = '';
}

function renderHint() {
  const data = hintData[currentHint];
  const modal = document.getElementById('hintModal');
  if (!modal || !data) return;
  const badge = modal.querySelector('.hint-badge');
  const text  = modal.querySelector('.hint-text');
  const img   = document.getElementById('hintImg');
  if (badge) badge.textContent = 'HINT ' + data.num;
  if (text)  text.textContent  = data.text;
  if (img) {
    img.style.opacity = '';
    img.src = data.img;
    img.alt = data.title;
  }
  modal.querySelectorAll('.hint-dot').forEach((dot, i) => {
    dot.classList.toggle('active', i === currentHint);
  });
}

function nextHint() {
  if (currentHint < hintData.length - 1) { currentHint++; renderHint(); }
}
function prevHint() {
  if (currentHint > 0) { currentHint--; renderHint(); }
}

/* ─── Puzzle answer check ─── */
const CORRECT_ANSWERS = ['618', 'GRAVITY', 'BILL', 'DIPPER', 'PINE TREE', 'STANFORD'];

function checkAnswer() {
  const input    = document.getElementById('puzzleInput');
  const feedback = document.getElementById('puzzleFeedback');
  const checkBtn = document.getElementById('checkBtn');
  if (!input) return;

  const val = input.value.trim();
  if (!val) return;

  /* Elk ingevuld antwoord is goed */
  input.classList.remove('is-error');
  input.classList.add('is-success');
  if (feedback) {
    feedback.textContent = '✓ Correct! Het mysterie is opgelost...';
    feedback.className = 'pz-fb feedback-success';
  }
  if (checkBtn) checkBtn.disabled = true;
  setTimeout(() => { window.location.href = 'gefeliciteerd.html'; }, 1200);
}

/* ─── Filter system (dossiers page) ─── */
function initFilters() {
  const filterItems = document.querySelectorAll('.filter-item[data-filter]');
  const filterChecks = document.querySelectorAll('.filter-check');
  const cards = document.querySelectorAll('.dossier-card[data-category]');

  filterItems.forEach(item => {
    item.addEventListener('click', () => {
      filterItems.forEach(f => f.classList.remove('active'));
      item.classList.add('active');
      const filter = item.dataset.filter;
      cards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  const resetBtn = document.querySelector('.filter-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      filterChecks.forEach(c => c.checked = false);
      cards.forEach(c => c.style.display = '');
      filterItems.forEach(f => f.classList.remove('active'));
      if (filterItems[0]) filterItems[0].classList.add('active');
    });
  }
}

/* ─── Search ─── */
function initSearch() {
  const searchInputs = document.querySelectorAll('.home-search input, .dossiers-search input');
  searchInputs.forEach(input => {
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase();
      const cards = document.querySelectorAll('.dossier-card');
      cards.forEach(card => {
        const title = card.querySelector('.card-title');
        if (!title) return;
        card.style.display = title.textContent.toLowerCase().includes(q) ? '' : 'none';
      });
    });
  });
}

/* ─── Settings toggles (persist in localStorage) ─── */
function initSettings() {
  const toggles = document.querySelectorAll('.toggle[id]');
  toggles.forEach(toggle => {
    const saved = localStorage.getItem('setting_' + toggle.id);
    if (saved !== null) toggle.checked = saved === 'true';
    toggle.addEventListener('change', () => {
      localStorage.setItem('setting_' + toggle.id, toggle.checked);
    });
  });
}

/* ─── Ripple button effect ─── */
function initRipple() {
  document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function (e) {
      const rect = this.getBoundingClientRect();
      const ripple = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      ripple.style.cssText = `
        position:absolute;border-radius:50%;background:rgba(255,255,255,.15);
        width:${size}px;height:${size}px;
        left:${e.clientX - rect.left - size/2}px;
        top:${e.clientY - rect.top - size/2}px;
        transform:scale(0);animation:rippleAnim .4s ease;pointer-events:none;
      `;
      if (!this.style.position || this.style.position === 'static') {
        this.style.position = 'relative';
      }
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 420);
    });
  });
}

/* Add ripple keyframe dynamically */
const rippleStyle = document.createElement('style');
rippleStyle.textContent = '@keyframes rippleAnim{to{transform:scale(2);opacity:0}}';
document.head.appendChild(rippleStyle);

/* ─── Polaroid hover tilt reset ─── */
function initPolaroids() {
  document.querySelectorAll('.polaroid').forEach(pol => {
    pol.addEventListener('mouseenter', function () {
      this.style.zIndex = '10';
    });
    pol.addEventListener('mouseleave', function () {
      this.style.zIndex = '';
    });
  });
}

/* ─── Timeline hover ─── */
function initTimeline() {
  document.querySelectorAll('.tl-item').forEach(item => {
    item.addEventListener('click', function () {
      const href = this.dataset.href;
      if (href && !this.classList.contains('locked')) {
        window.location.href = href;
      }
    });
  });
}

/* ─── Modal close on backdrop click ─── */
function initModalClose() {
  document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
    backdrop.addEventListener('click', function (e) {
      if (e.target === this) closeHintModal();
    });
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeHintModal();
  });
}

/* ─── Clue row reveal ─── */
function initClueRows() {
  document.querySelectorAll('.clue-row:not(.locked)').forEach(row => {
    row.addEventListener('click', function () {
      this.classList.toggle('discovered');
      const eye = this.querySelector('.clue-eye');
      if (eye) eye.textContent = this.classList.contains('discovered') ? '👁️' : '🔍';
    });
  });
}

/* ─── AR shutter click ─── */
function initAR() {
  const shutter = document.querySelector('.cam-shutter');
  const billSymbol = document.querySelector('.bill-symbol');
  if (shutter && billSymbol) {
    shutter.addEventListener('click', () => {
      billSymbol.style.transform = 'scale(1.3)';
      billSymbol.style.textShadow = '0 0 60px rgba(200,133,26,.8)';
      setTimeout(() => {
        billSymbol.style.transform = '';
        billSymbol.style.textShadow = '';
      }, 400);
    });
  }
}

/* ─── Progress bars on scroll into view ─── */
function initProgressBars() {
  const bars = document.querySelectorAll('[data-progress]');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        bar.style.width = bar.dataset.progress + '%';
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.3 });
  bars.forEach(bar => {
    bar.style.width = '0%';
    bar.style.transition = 'width .8s cubic-bezier(.4,0,.2,1)';
    observer.observe(bar);
  });
}

/* ─── Init all ─── */
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initFilters();
  initSearch();
  initSettings();
  initRipple();
  initPolaroids();
  initTimeline();
  initModalClose();
  initClueRows();
  initAR();
  initProgressBars();
});
