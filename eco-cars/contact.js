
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

  // Submenu toggle
  document.querySelectorAll('.sp-menu-toggle').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      const item = link.closest('.sp-menu-item');
      item.classList.toggle('open');
    });
  });
