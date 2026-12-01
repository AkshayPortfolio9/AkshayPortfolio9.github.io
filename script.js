// Accessible tab switcher for the Indian Railway case study
document.querySelectorAll('[data-switch]').forEach((root) => {
  const tabs = Array.from(root.querySelectorAll('[role="tab"]'));
  const panels = tabs.map((tab) => document.getElementById(tab.getAttribute('aria-controls')));

  const activate = (index) => {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (panels[i]) panels[i].hidden = !selected;
    });
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(index));
    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        const next = (index + 1) % tabs.length;
        activate(next);
        tabs[next].focus();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        const prev = (index - 1 + tabs.length) % tabs.length;
        activate(prev);
        tabs[prev].focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        activate(0);
        tabs[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        activate(tabs.length - 1);
        tabs[tabs.length - 1].focus();
      }
    });
  });
});

// Copy email address button (inline state change, no toast)
const copyBtn = document.getElementById('copy-email');
if (copyBtn) {
  copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = 'Email copied';
      setTimeout(() => {
        copyBtn.textContent = 'Copy email address';
      }, 2400);
    } catch {
      copyBtn.textContent = email;
    }
  });
}
