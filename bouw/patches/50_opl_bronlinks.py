# Opleidingen: begrippen met bronlink (3e element) en per module een lijst 'Bronnen' met links.
import pathlib
p = pathlib.Path(__file__).resolve().parents[1] / 'template.html'
s = p.read_text()
def rep(a, b):
    global s
    assert s.count(a) == 1, a[:60]
    s = s.replace(a, b)
rep('''${m.begrippen?`<div class="opl-begr"><h3>Begrippen</h3><dl>${m.begrippen.map(([t,u])=>`<dt>${esc(t)}</dt><dd>${esc(u)}</dd>`).join("")}</dl></div>`:""}''',
'''${m.begrippen?`<div class="opl-begr"><h3>Begrippen</h3><dl>${m.begrippen.map(([t,u,l])=>`<dt>${l?`<a href="${esc(l)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`:esc(t)}</dt><dd>${esc(u)}</dd>`).join("")}</dl></div>`:""}
          ${m.bronnen?`<div class="opl-bronnen"><h3>Bronnen en verder lezen</h3><ul>${m.bronnen.map(([t,l])=>`<li><a href="${esc(l)}" target="_blank" rel="noopener">${esc(t)} ↗</a><span>${esc(new URL(l).hostname.replace(/^www\\./,""))}</span></li>`).join("")}</ul></div>`:""}''')
rep('''  .opl-begr dt{font-weight:800}''', '''  .opl-begr dt a,.opl-bronnen a,.opl-tekst a{color:inherit;text-decoration:underline;text-decoration-color:var(--y);text-underline-offset:3px}
  .opl-bronnen{margin-top:22px;border-top:1px solid var(--line-2);padding-top:14px}
  .opl-bronnen ul{list-style:none;margin:8px 0 0;padding:0;display:grid;gap:6px;font-size:.9rem}
  .opl-bronnen li{display:flex;flex-wrap:wrap;gap:4px 10px;align-items:baseline}.opl-bronnen li span{color:var(--muted);font-size:.8rem}
  .opl-begr dt{font-weight:800}''')
p.write_text(s)
print('ok')
