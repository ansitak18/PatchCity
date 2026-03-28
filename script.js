// ── BOTTOM NAV ACTIVE STATE ──
function setActiveNav() {
  const page = window.location.pathname.split('/').pop();
  const navMap = {
    'index.html': 'nav-home',
    '': 'nav-home',
    'report.html': 'nav-report',
    'my-reports.html': 'nav-myreports',
    'leaderboard.html': 'nav-leaderboard'
  };
  const activeId = navMap[page];
  if (activeId) {
    const el = document.getElementById(activeId);
    if (el) {
      el.classList.add('active');
      const svg = el.querySelector('svg');
      if (svg) svg.setAttribute('stroke', '#ea6c1e');
    }
  }
}

// ── CATEGORY SELECTION (Report page) ──
function initCatSelect() {
  const cats = document.querySelectorAll('.cat-item');
  cats.forEach(cat => {
    cat.addEventListener('click', () => {
      cats.forEach(c => c.classList.remove('active'));
      cat.classList.add('active');
    });
  });
}

// ── TAB FILTER (My Reports page) ──
function initTabs() {
  const tabs = document.querySelectorAll('.tab');
  const items = document.querySelectorAll('.report-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.textContent.trim().toLowerCase();
      items.forEach(item => {
        if (filter === 'all') {
          item.style.display = 'flex';
        } else {
          const badge = item.querySelector('.status-badge');
          if (badge && badge.textContent.trim().toLowerCase() === filter) {
            item.style.display = 'flex';
          } else {
            item.style.display = 'none';
          }
        }
      });
    });
  });
}

// ── LEADERBOARD TABS ──
function initLbTabs() {
  const segs = document.querySelectorAll('.seg');
  const citizensSection = document.getElementById('citizens-section');
  const wardsSection = document.getElementById('wards-section');

  segs.forEach(seg => {
    seg.addEventListener('click', () => {
      segs.forEach(s => s.classList.remove('active'));
      seg.classList.add('active');

      const label = seg.textContent.trim().toLowerCase();
      if (citizensSection && wardsSection) {
        if (label === 'citizens') {
          citizensSection.style.display = 'block';
          wardsSection.style.display = 'none';
        } else {
          citizensSection.style.display = 'none';
          wardsSection.style.display = 'block';
        }
      }
    });
  });
}

// ── SUBMIT FORM (Report page) ──
function initSubmit() {
  const btn = document.querySelector('.submit-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const desc = document.querySelector('textarea.finput');
    if (desc && desc.value.trim() === '') {
      desc.style.borderColor = '#e24b4a';
      desc.focus();
      return;
    }
    // Show success feedback
    btn.textContent = '✓ Report Submitted!';
    btn.style.background = '#27500A';
    setTimeout(() => {
      window.location.href = 'my-reports.html';
    }, 1200);
  });
}

// ── LOCATION BUTTON ──
function initLocation() {
  const locBtn = document.querySelector('.loc-btn');
  if (!locBtn) return;
  locBtn.addEventListener('click', () => {
    if (navigator.geolocation) {
      locBtn.textContent = 'Detecting...';
      navigator.geolocation.getCurrentPosition(
        () => { locBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#c45510" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Location detected`; },
        () => { locBtn.innerHTML = `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#c45510" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> Use my location`; }
      );
    }
  });
}

// ── UPLOAD ZONE ──
function initUpload() {
  const zone = document.querySelector('.upload-zone');
  const btn = document.querySelector('.upload-btn');
  const input = document.getElementById('photo-input');
  if (!zone || !btn || !input) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    input.click();
  });
  zone.addEventListener('click', () => input.click());

  input.addEventListener('change', () => {
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = (e) => {
        zone.innerHTML = `<img src="${e.target.result}" style="max-height:100px;border-radius:8px;object-fit:cover;" alt="Uploaded"/>
          <div style="font-size:11px;color:#27500A;margin-top:8px;font-weight:600;">✓ Photo added</div>`;
      };
      reader.readAsDataURL(input.files[0]);
    }
  });
}

// ── INIT ON LOAD ──
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initCatSelect();
  initTabs();
  initLbTabs();
  initSubmit();
  initLocation();
  initUpload();
});