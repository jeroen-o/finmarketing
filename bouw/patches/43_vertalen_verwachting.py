"""Dossier vertalen: Q1 2027-aankondiging als verwachting formuleren."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'data', 'extra2.js'); s = open(p, encoding='utf-8').read()
a = '"In het eerste kwartaal van 2027 kan dit ook in de hypotheekadviessoftware van Blinqx"'
assert s.count(a) == 1
s = s.replace(a, '"Naar verwachting kan dit in het eerste kwartaal van 2027 ook in de hypotheekadviessoftware van Blinqx"')
open(p, 'w', encoding='utf-8').write(s)
print('patch 43 ok')
