export const state = {
  gold: 100,
  base: null,
  topping: null,
  mixCount: 0,
  maxMix: 5,
  completedSlime: null,
  dex: new Set()
};

export function resetBowl() {
  state.base = null;
  state.topping = null;
  state.mixCount = 0;
  state.completedSlime = null;
}
