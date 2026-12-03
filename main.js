import { BASES } from './bases.js';
import { TOPPINGS } from './toppings.js';
import { RECIPES } from './recipes.js';
import { state, resetBowl } from './state.js';
import { updateUI } from './ui.js';

function init() {
  const baseList = document.getElementById('base-list');
  BASES.forEach(b => {
    const btn = document.createElement('button');
    btn.textContent = `${b.name} (${b.cost}G)`;
    btn.onclick = () => {
      if (state.base || state.gold < b.cost) return;
      state.gold -= b.cost;
      state.base = b;
      updateUI();
    };
    baseList.appendChild(btn);
  });

  const toppingList = document.getElementById('topping-list');
  TOPPINGS.forEach(t => {
    const btn = document.createElement('button');
    btn.textContent = `${t.name} (${t.cost}G)`;
    btn.onclick = () => {
      if (!state.base || state.topping || state.gold < t.cost) return;
      state.gold -= t.cost;
      state.topping = t;
      updateUI();
    };
    toppingList.appendChild(btn);
  });

  document.getElementById('btn-mix').onclick = () => {
    if (state.mixCount >= state.maxMix) return;
    state.mixCount++;
    
    const slimeEl = document.getElementById('slime-body');
    slimeEl.classList.add('squish');
    setTimeout(() => slimeEl.classList.remove('squish'), 150);

    if (state.mixCount === state.maxMix) {
      const found = RECIPES.find(r => r.base === state.base.id && r.topping === state.topping.id);
      state.completedSlime = found || { name: '정체불명 슬라임', price: 15 };
      if (found) state.dex.add(found.name);
    }
    updateUI();
  };

  document.getElementById('btn-sell').onclick = () => {
    if (!state.completedSlime) return;
    state.gold += state.completedSlime.price;
    resetBowl();
    updateUI();
  };

  document.getElementById('btn-reset').onclick = () => {
    resetBowl();
    updateUI();
  };

  updateUI();
}

init();
