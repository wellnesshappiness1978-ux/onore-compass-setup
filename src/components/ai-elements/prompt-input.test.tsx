// @vitest-environment happy-dom
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { describe, expect, it, vi } from 'vitest';
import { PromptInput, PromptInputSubmit, PromptInputTextarea } from './prompt-input';

async function mount(submitOnEnter: boolean) {
  const host = document.createElement('div');
  document.body.append(host);
  const root = createRoot(host);
  await act(async () => root.render(
    <PromptInput onSubmit={() => undefined}>
      <PromptInputTextarea submitOnEnter={submitOnEnter} />
      <PromptInputSubmit />
    </PromptInput>,
  ));
  const field = host.querySelector('textarea');
  const form = host.querySelector('form');
  if (!field || !form) throw new Error('Missing composer');
  const submitted = vi.fn();
  form.addEventListener('submit', submitted);
  const press = async (init: KeyboardEventInit) => {
    const event = new KeyboardEvent('keydown', { bubbles: true, cancelable: true, key: 'Enter', ...init });
    await act(async () => { field.dispatchEvent(event); });
    return event.defaultPrevented;
  };
  return { field, submitted, press, done: async () => { await act(async () => root.unmount()); host.remove(); } };
}

describe('consultation composer: Enter is a line break', () => {
  it('never submits on a plain Enter and leaves the line break to the browser', async () => {
    const c = await mount(false);
    expect(await c.press({})).toBe(false);
    expect(c.submitted).not.toHaveBeenCalled();
    expect(c.field.getAttribute('enterkeyhint')).toBe('enter');
    await c.done();
  });
  it('submits with Ctrl+Enter and Cmd+Enter', async () => {
    const c = await mount(false);
    expect(await c.press({ ctrlKey: true })).toBe(true);
    expect(await c.press({ metaKey: true })).toBe(true);
    expect(c.submitted).toHaveBeenCalledTimes(2);
    await c.done();
  });
  it('never submits while an IME conversion is being confirmed, even with Ctrl', async () => {
    const c = await mount(false);
    expect(await c.press({ isComposing: true })).toBe(false);
    expect(await c.press({ isComposing: true, ctrlKey: true })).toBe(false);
    await act(async () => { c.field.dispatchEvent(new CompositionEvent('compositionstart', { bubbles: true, data: 'に' })); });
    expect(await c.press({ ctrlKey: true })).toBe(false);
    expect(c.submitted).not.toHaveBeenCalled();
    await c.done();
  });
  it('keeps Enter-to-send where the mode is not enabled', async () => {
    const c = await mount(true);
    expect(await c.press({})).toBe(true);
    expect(c.submitted).toHaveBeenCalledTimes(1);
    await c.done();
  });
});
