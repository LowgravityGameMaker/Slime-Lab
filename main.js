import { BASES } from './bases.js?v=2';
import { TOPPINGS } from './toppings.js?v=2';
import { RECIPES } from './recipes.js?v=2';
import { state, resetBowl } from './state.js?v=2';
import { updateUI, renderToppings, renderDex } from './ui.js?v=2';

function init() {
  const baseList = document.getElementById('base-list');
  BASES.forEach(b => {
    const btn = document.createElement('button');
    btn.textContent = `${b.name} (${b.cost}G)`;
    btn.onclick = () => {
      if (state.step !== 'BASE' || state.gold < b.cost) return;
      state.gold -= b.cost;
      state.base = b;
      state.step = 'TOPPING';
      updateUI();
    };
    baseList.appendChild(btn);
  });

  const toppingList = document.getElementById('topping-list');
  TOPPINGS.forEach(t => {
    const btn = document.createElement('button');
    btn.textContent = `${t.name} (${t.cost}G)`;
    btn.onclick = () => {
      if (state.step !== 'TOPPING' || state.gold < t.cost) return;
      state.gold -= t.cost;
      state.topping = t;
      state.step = 'MIX';
      renderToppings();
      updateUI();
    };
    toppingList.appendChild(btn);
  });

  const slimeEl = document.getElementById('slime-body');
  slimeEl.onclick = () => {
    if (state.step !== 'MIX') return;
    state.mixCount++;

    slimeEl.classList.remove('squish');
    void slimeEl.offsetWidth;
    slimeEl.classList.add('squish');

    if (state.mixCount >= state.maxMix) {
      const found = RECIPES.find(r => r.base === state.base.id && r.topping === state.topping.id);
      state.completedSlime = found || { name: '정체불명 슬라임', price: 15 };
      if (found) state.dex.add(found.name);
      state.step = 'DONE';
    }
    updateUI();
  };

  document.getElementById('btn-sell').onclick = () => {
    if (state.step !== 'DONE') return;
    state.gold += state.completedSlime.price;
    resetBowl();
    updateUI();
  };

  document.getElementById('btn-reset').onclick = () => {
    resetBowl();
    updateUI();
  };

  document.getElementById('btn-dex').onclick = () => {
    renderDex();
    document.getElementById('dex-modal').classList.remove('hidden');
  };

  document.getElementById('btn-close-dex').onclick = () => {
    document.getElementById('dex-modal').classList.add('hidden');
  };

  updateUI();
}

init();
