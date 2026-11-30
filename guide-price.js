// Page 2 behaviour. The calendar section is ALWAYS visible — tier buttons only
// scroll to it (via href="#calendar") and remember which tier was chosen.

const label = document.getElementById('selected-tier');

document.querySelectorAll('.js-tier').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tier = btn.getAttribute('data-tier') || '';
    if (label) label.textContent = tier ? `You selected: ${tier}` : '';
    try { sessionStorage.setItem('selectedTier', tier); } catch (e) { /* storage unavailable */ }
    // TODO: pass selected tier into the GHL calendar embed (hidden field / URL param)
    // once a custom field for it exists in GoHighLevel.
  });
});

document.querySelectorAll('.js-year').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
