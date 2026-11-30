"""Actiefbeheer.nl als derde partnerkaart boven de footer."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def patch(rel, pairs):
    p = os.path.join(B, rel); s = open(p, encoding='utf-8').read()
    for a, b in pairs:
        assert s.count(a) == 1, (rel, a[:60], s.count(a)); s = s.replace(a, b)
    open(p, 'w', encoding='utf-8').write(s)
LOGO = ('data:image/svg+xml,' +
  "%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 70'%3E"
  "%3Crect x='3' y='3' width='64' height='64' rx='14' fill='%231D2632'/%3E"
  "%3Cpath d='M35 9 58 22v26L35 61 12 48V22z' fill='%23FFCD00'/%3E"
  "%3Cpath d='M35 21.5 46.5 28v14L35 48.5 23.5 42V28z' fill='%231D2632'/%3E"
  "%3Cpath d='M35 29.2 39.8 32v6L35 40.8 30.2 38v-6z' fill='%23FFCD00'/%3E"
  "%3Ctext x='80' y='38' font-family='Arial,Helvetica,sans-serif' font-size='27' font-weight='800' fill='%231D2632'%3EActiefbeheer%3Ctspan fill='%23B38F00'%3E.nl%3C/tspan%3E%3C/text%3E"
  "%3Ctext x='81' y='58' font-family='Arial,Helvetica,sans-serif' font-size='13' fill='%235B6675'%3Eeen activiteit van Blinqx%3C/text%3E%3C/svg%3E")
AB = "https://actiefbeheer.nl/"
patch('data/partners.js', [
 ('''<h2 class="sec-title">Partners voor <u>kennis en compliance</u></h2><p class="sec-sub">Voor opleidingen, compliance, documenten, masterclasses en promotiematerialen verwijzen we je graag door.</p>''',
  '''<h2 class="sec-title">Partners voor <u>kennis, compliance en nazorg</u></h2><p class="sec-sub">Voor opleidingen, compliance, documenten, masterclasses, promotiematerialen en actief klantbeheer verwijzen we je graag door.</p>'''),
 ('''    </div></div>`;
}''', '''      <div class="pc cut"><img src="''' + LOGO + '''" alt="Actiefbeheer.nl, een activiteit van Blinqx"><h3>Actief klantbeheer en nazorg</h3><p>Actiefbeheer.nl bundelt alles om nazorg en actief beheer van je portefeuille in te richten: wat de AFM verwacht, scans, signalering, uitbesteding en modeldocumenten.</p>
        <div class="links"><a href="#/item/actiefbeheer"><span>Over Actiefbeheer.nl</span><small>→</small></a><a href="''' + AB + '''wat-zegt-de-afm-over-nazorg-en-actiefbeheer.html" target="_blank" rel="noopener"><span>Wat zegt de AFM over nazorg?</span><small>↗</small></a><a href="#/item/actiefbeheerscan"><span>Actiefbeheerscan</span><small>→</small></a><a href="https://demo-hypotheek-kantoor.nl/nazorg.html" target="_blank" rel="noopener"><span>Voorbeeld van een nazorgpagina</span><small>↗</small></a><a href="''' + AB + '''index.html" target="_blank" rel="noopener"><span>Naar Actiefbeheer.nl</span><small>↗</small></a></div></div>
    </div></div>`;
}''')])
patch('template.html', [('.partners{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px;margin-bottom:44px}',
  '.partners{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-bottom:44px}\n  @media (max-width:1000px){ .partners{grid-template-columns:repeat(2,minmax(0,1fr))} }')])
print('patch 32 ok')
