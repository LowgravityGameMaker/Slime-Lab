import { state } from './state.js';
import { BASES } from './bases.js';
import { TOPPINGS } from './toppings.js';
import { RECIPES } from './recipes.js';

export function renderToppings() {
  const layer = document.getElementById('topping-layer');
  layer.innerHTML = '';
  if (!state.topping) return;

  for (let i = 0; i < 18; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.width = `${state.topping.size}px`;
    p.style.height = `${state.topping.size}px`;
    p.style.backgroundColor = state.topping.color;
    p.style.borderRadius = state.topping.shape;
    p.style.top = `${15 + Math.random() * 70}%`;
    p.style.left = `${15 + Math.random() * 70}%`;
    p.style.boxShadow = '0 1px 2px rgba(0,0,0,0.3)';
    layer.appendChild(p);
  }
}

export function renderDex() {
  const list = document.getElementById('dex-list');
  list.innerHTML = '';
  RECIPES.forEach(r => {
    const isUnlocked = state.dex.has(r.name);
    const baseName = BASES.find(b => b.id === r.base).name;
    const topName = TOPPINGS.find(t => t.id === r.topping).name;

    const item = document.createElement('div');
    item.className = `dex-item ${isUnlocked ? 'unlocked' : ''}`;
    item.innerHTML = isUnlocked
      ? `<span>${r.name} (${baseName}+${topName})</span><span>${r.price}G</span>`
      : `<span>??? (${baseName} + ${topName})</span><span>미발견</span>`;
    list.appendChild(item);
  });
}

export function updateUI() {
  document.getElementById('gold-display').textContent = `골드: ${state.gold}G`;
  document.getElementById('btn-dex').textContent = `도감 (${state.dex.size}/${RECIPES.length})`;

  const slimeEl = document.getElementById('slime-body');
  if (state.base) {
    slimeEl.classList.add('active');
    slimeEl.style.backgroundColor = state.base.color;
  } else {
    slimeEl.classList.remove('active');
    document.getElementById('topping-layer').innerHTML = '';
  }

  document.querySelectorAll('#base-list button').forEach(btn => {
    btn.disabled = state.step !== 'BASE';
  });

  document.querySelectorAll('#topping-list button').forEach(btn => {
    btn.disabled = state.step !== 'TOPPING';
  });

  document.getElementById('btn-sell').disabled = state.step !== 'DONE';
  document.getElementById('btn-reset').disabled = state.step === 'BASE';

  const statusEl = document.getElementById('status-text');
  if (state.step === 'BASE') {
    statusEl.textContent = '1단계: 베이스를 선택하세요';
  } else if (state.step === 'TOPPING') {
    statusEl.textContent = '2단계: 토핑을 선택하세요';
  } else if (state.step === 'MIX') {
    statusEl.textContent = `3단계: 슬라임을 터치해 반죽하세요 (${state.mixCount}/${state.maxMix})`;
  } else if (state.step === 'DONE') {
    statusEl.textContent = `완성! ${state.completedSlime.name} (+${state.completedSlime.price}G)`;
  }
}
