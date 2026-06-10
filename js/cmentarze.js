function initCemeteriesPage() {
  if (typeof CEMETERY_DATA === 'undefined') return;

  const tabsEl = document.getElementById('region-tabs');
  const contentEl = document.getElementById('cem-content');
  const sidebarLabel = document.getElementById('cem-region-label');
  const freeBadge = document.getElementById('cem-free-badge');
  if (!tabsEl || !contentEl) return;

  let activeRegion = 'warszawa';

  Object.keys(CEMETERY_DATA).forEach(key => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'region-tab' + (key === activeRegion ? ' active' : '');
    btn.textContent = CEMETERY_DATA[key].label;
    btn.dataset.region = key;
    btn.addEventListener('click', () => switchRegion(key));
    tabsEl.appendChild(btn);
  });

  function switchRegion(key) {
    activeRegion = key;
    tabsEl.querySelectorAll('.region-tab').forEach(t => {
      t.classList.toggle('active', t.dataset.region === key);
    });
    renderRegion(key);
  }

  function renderRegion(key) {
    const region = CEMETERY_DATA[key];
    sidebarLabel.textContent = region.label;
    freeBadge.style.display = key === 'warszawa' ? 'flex' : 'none';

    contentEl.innerHTML = '';

    if (region.flat) {
      const grid = document.createElement('div');
      grid.className = 'cem-grid';
      region.flat.forEach((name, i) => {
        grid.appendChild(createFlatItem(name, i + 1));
      });
      contentEl.appendChild(grid);
    } else if (region.groups) {
      const grid = document.createElement('div');
      grid.className = 'cem-grid';
      region.groups.forEach((group, i) => {
        if (group.cemeteries && group.cemeteries.length) {
          grid.appendChild(createAccordion(group, i));
        } else {
          grid.appendChild(createSimpleCity(group.city, i));
        }
      });
      contentEl.appendChild(grid);
    }
  }

  function createNum(n) {
    const el = document.createElement('span');
    el.className = 'cemetery-num';
    el.textContent = String(n).padStart(2, '0');
    return el;
  }

  function createFlatItem(name, num) {
    const el = document.createElement('div');
    el.className = 'cem-flat-item';
    el.appendChild(createNum(num));
    const span = document.createElement('span');
    span.style.cssText = 'font-size:1.05rem;font-weight:500;line-height:1.4';
    span.textContent = name;
    el.appendChild(span);
    return el;
  }

  function createSimpleCity(city, index) {
    const el = document.createElement('div');
    el.className = 'cem-city-simple';
    el.appendChild(createNum(index + 1));
    const span = document.createElement('span');
    span.style.cssText = 'font-size:1.05rem;font-weight:500';
    span.textContent = city;
    el.appendChild(span);
    return el;
  }

  function createAccordion(group, index) {
    const wrap = document.createElement('div');
    wrap.className = 'cem-city-accordion';

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cem-city-btn';
    btn.innerHTML = `
      ${createNum(index + 1).outerHTML}
      <span class="city-name">${group.city}</span>
      <span class="city-count">(${group.cemeteries.length})</span>
      <span class="chevron">▼</span>
    `;

    const listWrap = document.createElement('div');
    listWrap.className = 'cem-city-list';
    const ul = document.createElement('ul');
    group.cemeteries.forEach(c => {
      const li = document.createElement('li');
      li.innerHTML = `
        <span class="cem-pin">📍</span>
        <div>
          <div class="cem-item-name">${c.name}</div>
          <div class="cem-item-addr">${c.address}</div>
        </div>
      `;
      ul.appendChild(li);
    });
    listWrap.appendChild(ul);

    btn.addEventListener('click', () => {
      const wasOpen = wrap.classList.contains('open');
      contentEl.querySelectorAll('.cem-city-accordion.open').forEach(a => a.classList.remove('open'));
      if (!wasOpen) wrap.classList.add('open');
    });

    wrap.appendChild(btn);
    wrap.appendChild(listWrap);
    return wrap;
  }

  renderRegion(activeRegion);
}

document.addEventListener('DOMContentLoaded', initCemeteriesPage);
