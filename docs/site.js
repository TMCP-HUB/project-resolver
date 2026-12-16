(() => {
  const options = document.querySelector('#options');
  const tabs = [...options.querySelectorAll('a')];
  const panels = tabs.map(tab => document.querySelector(tab.hash));
  options.setAttribute('role', 'tablist');

  function show(tab) {
    tabs.forEach((item, i) => {
      item.tabIndex = item === tab ? 0 : -1;
      item.setAttribute('aria-selected', String(item === tab));
      panels[i].hidden = item !== tab;
    });
  }
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    tab.setAttribute('aria-controls', panels[i].id);
    panels[i].setAttribute('role', 'tabpanel');
    panels[i].setAttribute('aria-labelledby', tab.id);
    panels[i].tabIndex = 0;
    tab.addEventListener('click', event => {
      event.preventDefault();
      show(tab);
    });
    tab.addEventListener('keydown', event => {
      const keys = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1, ' ': i };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      const target = tabs[(keys[event.key] + tabs.length) % tabs.length];
      show(target);
      target.focus();
    });
  });
  function sync() {
    const active = tabs.find(tab => tab.hash === location.hash);
    if (active) {
      show(active);
      options.scrollIntoView({block:'center'});
    }
  }
  show(tabs[0]);
  sync();
  addEventListener('hashchange', sync);

  for (const button of document.querySelectorAll('[data-copy]')) {
    button.hidden = false;
    const panel = button.closest('.choice');
    const status = panel.querySelector('.status');
    const label = button.querySelector('span');
    const original = label.textContent;
    let timeout;
    button.addEventListener('click', async () => {
      const target = document.getElementById(button.dataset.copy);
      clearTimeout(timeout);
      try {
        await navigator.clipboard.writeText(target.href || target.textContent);
        label.textContent = 'Copied';
        status.classList.add('visually-hidden');
        status.textContent = 'Copied to clipboard.';
        timeout = setTimeout(() => {
          label.textContent = original;
          status.textContent = '';
        }, 2300);
      } catch {
        status.classList.remove('visually-hidden');
        if (target.href) {
          status.textContent = 'Copy this link manually. ' + target.href;
        } else {
          const selection = window.getSelection();
          selection.selectAllChildren(target);
          status.textContent = 'Use your device’s Copy action on the selected command.';
        }
      }
    });
  }
})();
