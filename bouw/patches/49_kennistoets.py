"""Opleiding: 'quiz' heet 'kennistoets'; afsluiter en niveau per opleiding instelbaar."""
import os
B = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = os.path.join(B, 'template.html'); s = open(p, encoding='utf-8').read()
def rep(a, b):
    global s
    assert s.count(a) == 1, (a[:80], s.count(a)); s = s.replace(a, b)
rep('<span>Afsluitende quiz</span><span>Niveau: basis</span>', '<span>${esc(O.afsluiter||"Afsluitende kennistoets")}</span><span>Niveau: ${esc(O.niveau||"basis")}</span>')
rep('<button type="submit" class="btn btn-k">Quiz nakijken</button>', '<button type="submit" class="btn btn-k">Kennistoets nakijken</button>')
rep('${st.quiz.goed} van ${Q.length} quizvragen goed', '${st.quiz.goed} van ${Q.length} toetsvragen goed')
open(p, 'w', encoding='utf-8').write(s); print('patch 49 ok')
