// Run with: frun test   (after fnode build)
import { test } from 'node:test';
import assert from 'node:assert/strict';

import { React, lib, draw, act } from './env.mjs';

const Dialog = lib.default;
const h = React.createElement;

const q = (selector) => document.querySelector(selector);
const all = (selector) => [...document.querySelectorAll(selector)];
const click = (element) => act(async () => { element.dispatchEvent(new window.MouseEvent('click', { bubbles: true })); });

test('a welcome: a title, a few words, and a button that says the step is done', async () => {
  let done = 0;
  const screen = await draw(h(Dialog, {
    title: 'Tell us about your visit',
    description: 'Five short questions.',
    controls: [{ title: 'Start' }],
    actionClick: () => done++
  }));

  assert.equal(q('h1.asya-title').textContent, 'Tell us about your visit');
  assert.equal(q('.asya-description').textContent, 'Five short questions.');
  assert.equal(q('.asya-content'), null, 'nothing to answer with');
  assert.equal(q('.asya-message'), null);
  assert.equal(q('.asya-hint'), null, 'it does not ask, so it says nothing about Enter');

  const button = q('.asya-button');
  assert.equal(button.dataset.kind, 'primary');
  assert.equal(document.activeElement, button, 'the next step has the focus, so Enter goes on');

  await click(button);
  assert.equal(done, 1);
  await screen.remove();
});

test('a statement between questions: how far, and a way back', async () => {
  const calls = [];
  const screen = await draw(h(Dialog, {
    title: 'Now a few words about the room',
    progress: 0.6,
    controls: [{ title: 'Continue' }, { title: 'Back', action: () => calls.push('back') }],
    actionClick: () => calls.push('done')
  }));

  assert.equal(q('.asya-progress').getAttribute('aria-valuenow'), '60');
  const [next, back] = all('.asya-button');
  await click(back);
  await click(next);
  assert.deepEqual(calls, ['back', 'done']);
  await screen.remove();
});

test('the end: no button, the flow stays there', async () => {
  const screen = await draw(h(Dialog, { title: 'Thank you', description: 'Your answers are on their way.' }));
  assert.equal(all('.asya-button').length, 0);
  assert.equal(q('.asya-body'), null);
  await screen.remove();
});

test('a flow changes the screen through the form object', async () => {
  const form = {};
  const screen = await draw(h(Dialog, { form, title: 'Sending', progress: true }));
  assert.equal(q('.asya-progress').hasAttribute('data-busy'), true);

  await screen.during(() => { form.setTitle('Sent'); form.setProgress(false); form.setControls([{ title: 'Close' }]); });
  assert.equal(q('.asya-title').textContent, 'Sent');
  assert.equal(q('.asya-progress'), null);
  assert.equal(q('.asya-button').textContent, 'Close');
  await screen.remove();
});
