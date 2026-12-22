// Run with: node --test tests/saved-names.test.cjs
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

test('saved workout names are rendered as literal text, never HTML', () => {
  const names = ['Push A', '<b>Legs & Pull</b>', '<img src=x onerror="x">',
    'A "quote" & \'quote\'', '', null, 'Český trénink 💪'];
  const workouts = names.map(name => ({
    name, settings: { goal: 'strength', difficulty: 'beginner' },
    createdAt: '2026-12-22', estimatedTimeSec: 60
  }));
  const nodes = names.map(() => ({ textContent: '' }));
  const list = {
    innerHTML: '',
    querySelectorAll(selector) {
      assert.equal(selector, '.saved-item__name');
      return nodes;
    }
  };
  const ctx = vm.createContext({
    document: { getElementById: () => list },
    App: { state: { savedWorkouts: workouts } },
    Engine: { formatTime: () => '1m' }
  });
  const source = fs.readFileSync(path.join(__dirname, '../js/ui.js'), 'utf8');
  vm.runInContext(source + '\nUI.init(); UI.renderSavedList();', ctx);
  assert.equal((list.innerHTML.match(/<div class="saved-item__name"><\/div>/g) || []).length, names.length);
  assert.deepEqual(nodes.map(node => node.textContent), names.map(name => name || 'Workout'));
  assert.ok(!list.innerHTML.includes('<img src=x'));
  assert.ok(!list.innerHTML.includes('<b>Legs & Pull</b>'));
  for (let i = 0; i < names.length; i++) {
    assert.ok(list.innerHTML.includes('data-action="load" data-index="' + i + '"'));
    assert.ok(list.innerHTML.includes('data-action="delete" data-index="' + i + '"'));
  }
  ctx.App.state.savedWorkouts = [];
  vm.runInContext('UI.renderSavedList();', ctx);
  assert.ok(list.innerHTML.includes('No saved workouts yet.'));
});
