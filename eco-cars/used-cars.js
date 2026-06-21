function toggleFilter(header) {
  const body = header.nextElementSibling;
  const icon = header.querySelector('.toggle-icon');
  const isOpen = body.classList.toggle('open');
  if (icon) icon.textContent = isOpen ? '–' : '+';
}

function clearFilters() {
  document.querySelectorAll('.sidebar select').forEach(el => el.selectedIndex = 0);
  document.querySelectorAll('.sidebar input[type="checkbox"]').forEach(el => el.checked = false);
}

// Clear filters
function clearFilters() {
  document.querySelectorAll('.sidebar select, .sidebar input[type="text"]').forEach(el => {
    if (el.tagName === 'SELECT') el.selectedIndex = 0;
    else el.value = '';
  });
}

// Side Panel
const sidePanel = document.getElementById('sidePanel');
const sidePanelClose = document.getElementById('sidePanelClose');
const sidePanelOverlay = document.getElementById('sidePanelOverlay');

function openPanel() {
  sidePanel?.classList.add('open');
  sidePanelOverlay?.classList.add('open');
  document.body.style.overflow = 'hidden';
  document.body.style.position = 'fixed';
  document.body.style.width = '100%';
}
function closePanel() {
  sidePanel?.classList.remove('open');
  sidePanelOverlay?.classList.remove('open');
  document.body.style.overflow = '';
  document.body.style.position = '';
  document.body.style.width = '';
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