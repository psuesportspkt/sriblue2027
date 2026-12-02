/* Sri Blue Esports : สคริปต์หน้าเว็บ */
(function () {
  // เมนูมือถือ
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open);
      toggle.textContent = open ? 'ปิด' : 'เมนู';
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'เมนู';
    }));
  }

  // นับถอยหลังถึงวันแข่ง
  const cd = document.querySelector('.countdown');
  if (cd) {
    const start = new Date(cd.dataset.start).getTime();
    const out = u => cd.querySelector('[data-unit="' + u + '"]');
    const pad = n => String(n).padStart(2, '0');
    const tick = () => {
      let diff = Math.max(0, start - Date.now());
      if (diff === 0) {
        cd.classList.add('is-live');
        cd.setAttribute('aria-label', 'การแข่งขันเริ่มแล้ว');
      }
      const d = Math.floor(diff / 864e5); diff %= 864e5;
      const h = Math.floor(diff / 36e5);  diff %= 36e5;
      const m = Math.floor(diff / 6e4);
      const s = Math.floor((diff % 6e4) / 1e3);
      out('d').textContent = d;
      out('h').textContent = pad(h);
      out('m').textContent = pad(m);
      out('s').textContent = pad(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  // ฟอร์มสมัคร: เตือนเมื่อเลือกตำแหน่งซ้ำ
  const lanes = document.querySelectorAll('.lane-select');
  const checkLanes = () => {
    const seen = {};
    lanes.forEach(s => { if (s.value) seen[s.value] = (seen[s.value] || 0) + 1; });
    lanes.forEach(s => s.classList.toggle('is-dup', !!s.value && seen[s.value] > 1));
  };
  lanes.forEach(s => s.addEventListener('change', checkLanes));
  checkLanes();

  // ฟอร์มสมัคร: ต้องติ๊กยอมรับกติกาก่อนส่ง
  const form = document.querySelector('.reg-form');
  const agree = document.getElementById('agree');
  if (form && agree) {
    form.addEventListener('submit', e => {
      if (!agree.checked) {
        e.preventDefault();
        agree.focus();
        alert('ติ๊กยอมรับกติกาการแข่งขันก่อนส่งใบสมัคร');
      }
    });
  }

  // ยืนยันก่อนลบ (หน้าแอดมิน)
  document.querySelectorAll('[data-confirm]').forEach(btn => {
    btn.addEventListener('click', e => {
      if (!confirm(btn.dataset.confirm)) e.preventDefault();
    });
  });
})();
