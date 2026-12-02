/* Material's checkboxes also track changes made by its overlays and navigation. */
const menuButton = document.querySelector('.site-menu-button');
const searchButton = document.querySelector('.site-search-button');

function connectPanel(button, panel, focusTarget) {
  if (!button || !panel) return;
  const toggle = button.control;
  button.setAttribute('aria-controls', panel.id);
  button.setAttribute('aria-expanded', String(toggle.checked));

  button.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    // Material's global Enter handler also clicks focused labels.
    event.stopPropagation();
    if (!event.repeat) button.click();
  });

  toggle.addEventListener('change', () => {
    button.setAttribute('aria-expanded', String(toggle.checked));
    if (toggle.checked) panel.querySelector(focusTarget)?.focus();
  });

  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !toggle.checked) return;
    event.preventDefault();
    event.stopPropagation();
    toggle.click();
    button.focus();
  }, true);
}

connectPanel(menuButton, document.querySelector('#site-navigation'), 'a[href]');
const searchPanel = document.querySelector('[data-md-component="search"]');
if (searchPanel) {
  searchPanel.id = 'site-search';
  connectPanel(searchButton, searchPanel, '[data-md-component="search-query"]');
}
