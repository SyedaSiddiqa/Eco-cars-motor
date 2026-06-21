  // Side Panel
  const sidePanel = document.getElementById('sidePanel');
  const sidePanelClose = document.getElementById('sidePanelClose');
  const sidePanelOverlay = document.getElementById('sidePanelOverlay');

  function openPanel() {
    sidePanel?.classList.add('open');
    sidePanelOverlay?.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closePanel() {
    sidePanel?.classList.remove('open');
    sidePanelOverlay?.classList.remove('open');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.nav-menu-trigger').forEach(el => {
    el.addEventListener('click', e => { e.preventDefault(); openPanel(); });
  });
  sidePanelClose?.addEventListener('click', closePanel);
  sidePanelOverlay?.addEventListener('click', closePanel);

  document.querySelectorAll('.sp-menu-item.has-sub .sp-menu-link').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      this.closest('.sp-menu-item').classList.toggle('open');
    });
  });
