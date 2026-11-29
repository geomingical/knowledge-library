(() => {
  const search = document.getElementById('search');
  const buttons = [...document.querySelectorAll('[data-filter]')];
  const groups = [...document.querySelectorAll('[data-group]')];
  const count = document.getElementById('result-count');
  const empty = document.getElementById('empty-state');
  const normalize = text => text.normalize('NFKC').toLocaleLowerCase('zh-Hant');
  const items = [...document.querySelectorAll('.reading-card')].map(element => ({
    element,
    type: element.dataset.type,
    text: normalize(`${element.closest('[data-group]')?.dataset.search || ''} ${element.textContent} ${element.dataset.search}`),
  }));
  let selectedType = 'all';

  for (const button of buttons) {
    const n = button.dataset.filter === 'all' ? items.length : items.filter(i => i.type === button.dataset.filter).length;
    button.querySelector('.n').textContent = n;
  }

  function update() {
    const terms = normalize(search.value).trim().split(/\s+/u).filter(Boolean);
    let visible = 0;
    for (const item of items) {
      const show = (selectedType === 'all' || item.type === selectedType) && terms.every(t => item.text.includes(t));
      item.element.hidden = !show;
      if (show) visible += 1;
    }
    for (const group of groups) {
      group.hidden = !group.querySelector('.reading-card:not([hidden])');
      for (const day of group.querySelectorAll('.day')) day.hidden = !day.querySelector('.reading-card:not([hidden])');
    }
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset.filter === selectedType));
    count.textContent = selectedType === 'all' && terms.length === 0
      ? `顯示全部 ${items.length} 篇`
      : `找到 ${visible} 篇，共 ${items.length} 篇`;
    empty.hidden = visible !== 0;
  }

  for (const button of buttons) button.addEventListener('click', () => { selectedType = button.dataset.filter; update(); });
  search.addEventListener('input', update);
  document.getElementById('reset-filters').addEventListener('click', () => {
    selectedType = 'all';
    search.value = '';
    update();
    search.focus();
  });
  update();
  document.getElementById('controls').hidden = false;
})();
