# Katzentarot ist umgezogen

Das Katzentarot liegt jetzt unter [felinopia.com](https://felinopia.com/). Programm, Texte und Verlauf stehen im Repo [felinopia](https://github.com/schwarzf/felinopia), **Änderungen gehören dorthin**.

Dieses Repo leitet nur noch alte Links weiter: `site/` enthält für jede frühere Seite eine kleine Weiterleitung. GitHub Pages muss hier eingeschaltet bleiben, und die Domain gehört nur ins Repo `felinopia`.

`site/` ist erzeugt und nicht von Hand zu ändern. Neu bauen im Repo `felinopia`:

```bash
python3 tools/old_address.py ../katzentarot/site
```
