import { state } from './state.js';
import { RECIPES } from './recipes.js';

export function updateUI() {
  document.getElementById('gold-display').textContent = `골드: ${state.gold}G`;
  document.getElementById('dex-count').textContent = `도감: ${state.dex.size}/${RECIPES.length}`;

  const slimeEl = document.getElementById('slime-body');
  if (state.base) {
    slimeEl.classList.add('active');
    slimeEl.style.backgroundColor = state.base.color;
  } else {
    slimeEl.classList.remove('active');
  }

  const mixBtn = document.getElementById('btn-mix');
  const sellBtn = document.getElementById('btn-sell');
  const statusEl = document.getElementById('status-text');

  mixBtn.textContent = `반죽하기 (${state.mixCount}/${state.maxMix})`;
  mixBtn.disabled = !state.base || !state.topping || state.completedSlime !== null;
  sellBtn.disabled = state.completedSlime === null;

  if (state.completedSlime) {
    statusEl.textContent = `완성: ${state.completedSlime.name} (+${state.completedSlime.price}G)`;
  } else if (state.base && state.topping) {
    statusEl.textContent = `${state.base.name} + ${state.topping.name}`;
  } else if (state.base) {
    statusEl.textContent = `${state.base.name} 선택됨. 토핑을 고르세요`;
  } else {
    statusEl.textContent = '베이스와 토핑을 선택하세요';
  }
}
