document.querySelectorAll('[data-model]').forEach(model => {
  const kind = model.dataset.model;
  if (kind === 'parts') {
    const buttons = [...model.querySelectorAll('[data-part]')];
    const descriptions = model.querySelectorAll('[data-description]');
    const shapes = model.querySelectorAll('[data-shape]');
    buttons.forEach(button => button.addEventListener('click', () => {
      const id = button.dataset.part;
      buttons.forEach(item => item.setAttribute('aria-pressed', item === button));
      descriptions.forEach(item => { item.hidden = item.dataset.description !== id; });
      shapes.forEach(item => item.classList.toggle('selected', item.dataset.shape === id));
    }));
    return;
  }
  const input = model.querySelector('input');
  const output = model.querySelector('output');
  const initial = input.value;
  const format = value => new Intl.NumberFormat('ja', {maximumFractionDigits:2}).format(value);
  function update() {
    const value = Number(input.value);
    if (kind === 'magnet') {
      const radius = 104 / value;
      model.querySelector('.trace').setAttribute('r', radius);
      model.querySelector('.particle').setAttribute('cx', 210 + radius);
      output.value = `磁場 ${format(value)} 倍 ／ 半径 ${format(100 / value)}%`;
    } else {
      const speed = Math.sqrt(value);
      model.querySelector('.speed-bar').setAttribute('width', 81 * speed);
      output.value = `温度 ${format(value)} 倍 ／ 速さ ${format(speed)} 倍`;
    }
  }
  input.addEventListener('input',update);
  model.querySelector('[data-reset]').addEventListener('click',()=>{input.value=initial;update();});
});
document.querySelectorAll('[data-power-flow]').forEach(flow => {
  const buttons = [...flow.querySelectorAll('[data-power-step]')];
  const details = [...flow.querySelectorAll('[data-power-detail]')];
  buttons.forEach(button => button.addEventListener('click', () => {
    const id = button.dataset.powerStep;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    details.forEach(item => { item.hidden = item.dataset.powerDetail !== id; });
  }));
});
const form = document.querySelector('.search-box');
if(form) {
  const script = document.createElement('script');
  const base = document.body.dataset.base;
  script.src = base+'assets/search-data.js';
  const normalize = text => text.normalize('NFKC').toLowerCase();
  const status = document.querySelector('#search-count');
  const results = document.querySelector('#search-results');
  function search() {
    const terms = normalize(form.querySelector('input').value).trim().split(/\s+/).filter(Boolean);
    const matches = window.fusionIndex.filter(item=>terms.every(term=>normalize(item.title+' '+item.description).includes(term)));
    status.textContent = matches.length+'件';
    results.replaceChildren(...matches.map(item=>{
      const row = document.createElement('li');
      const h = document.createElement('h2');
      const a = document.createElement('a');
      const p = document.createElement('p');
      a.href=base+(item.path ? item.path+'/' : 'index.html');
      a.textContent=item.title;
      p.textContent=item.description;
      h.append(a);row.append(h,p);
      return row;
    }));
  }
  form.addEventListener('submit',event=>{
    event.preventDefault();
    if(window.fusionIndex) search();
  });
  script.addEventListener('load',search);
  script.addEventListener('error',()=>{status.textContent='検索データを読み込めませんでした。';});
  document.head.append(script);
}
