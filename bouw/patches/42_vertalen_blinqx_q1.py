"""Dossier vertalen: aankondiging dat het in Q1 2027 ook in de Blinqx-hypotheekadviessoftware kan."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'data', 'extra2.js'); s = open(p, encoding='utf-8').read()
a = '"100% lokaal in je browser, zonder upload en zonder API"]'
assert s.count(a) == 1
s = s.replace(a, '"100% lokaal in je browser, zonder upload en zonder API","In het eerste kwartaal van 2027 kan dit ook in de hypotheekadviessoftware van Blinqx"]')
open(p, 'w', encoding='utf-8').write(s)
print('patch 42 ok')
