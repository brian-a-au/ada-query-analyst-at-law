/**
 * The last resort, when even Hunch's incident report could not be drawn. Built without the View, so it works
 * whatever state the view is in. Progress was saved as the player went, so reloading picks it up.
 */
export function plainCrash(detail: string, title = 'Something broke. Twice.', text = 'That was our bug, not your data. Your progress was saved. Reload to carry on.') {
  const box = document.createElement('div');
  box.setAttribute('role', 'alertdialog');
  box.setAttribute('aria-label', 'Something broke');
  box.style.cssText = 'position:fixed;inset:0;z-index:1000;display:grid;place-content:center;gap:12px;padding:24px;background:#120b1a;color:#f6f2e8;font:600 16px/1.5 system-ui,sans-serif;text-align:center';
  const h = document.createElement('h1');
  h.textContent = title;
  h.style.margin = '0';
  const p = document.createElement('p');
  p.textContent = text;
  p.style.margin = '0';
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = 'Reload';
  b.style.cssText = 'justify-self:center;padding:10px 22px;border-radius:10px;border:3px solid #21162b;background:#ffd43b;color:#21162b;font:800 16px system-ui,sans-serif;cursor:pointer';
  b.addEventListener('click', () => location.reload());
  const code = document.createElement('code');
  code.textContent = detail;
  code.style.cssText = 'font-size:12px;opacity:.6;max-width:560px;word-break:break-word';
  box.append(h, p, b, code);
  document.body.append(box);
  b.focus();
}
