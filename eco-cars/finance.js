  const panel = document.getElementById('sidePanel');
  const overlay = document.getElementById('spOverlay');

  document.querySelectorAll('.nav-menu-trigger').forEach(btn => {
    btn.addEventListener('click', e => {
      e.preventDefault();
      panel.classList.add('open');
      overlay.classList.add('active');
    });
  });

  document.getElementById('sidePanelClose').addEventListener('click', () => {
    panel.classList.remove('open');
    overlay.classList.remove('active');
  });

  overlay.addEventListener('click', () => {
    panel.classList.remove('open');
    overlay.classList.remove('active');
  });

  document.querySelectorAll('.sp-menu-toggle').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      link.closest('.sp-menu-item').classList.toggle('open');
    });
  });
