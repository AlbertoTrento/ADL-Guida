# Guida ADL Script e ADL Screen

Guida completa, con le foto, ad **ADL Script** e **ADL Screen** per la Creality K1C con CFS.

**Leggila qui:** https://albertotrento.github.io/ADL-Guida/

**In PDF:** https://albertotrento.github.io/ADL-Guida/ADL-Guida.pdf

**English:** https://albertotrento.github.io/ADL-Guida/en/ · PDF: https://albertotrento.github.io/ADL-Guida/en/ADL-Guide.pdf

## Come è fatta

- Le pagine in italiano sono in `docs/`, quelle in inglese in `docs-en/` con gli stessi nomi di file. Le immagini stanno solo in `docs/img/`.
- `mkdocs.yml` contiene il menu e il tema dell'italiano; `mkdocs-en.yml` riprende tutto e cambia solo lingua, titoli e menu.
- A ogni modifica su `main` il workflow `.github/workflows/pubblica.yml` costruisce le due versioni (l'inglese in `/en/`), crea un PDF per lingua e pubblica tutto su GitHub Pages.
- Quando cambi una pagina italiana, cambia anche quella inglese con lo stesso nome.

Per vederla sul computer:

```sh
pip install -r requirements.txt
cp -r docs/img docs-en/ && cp docs/stylesheets/adl.css docs-en/stylesheets/
mkdocs serve                     # italiano
mkdocs serve -f mkdocs-en.yml    # inglese
```

## Le foto

- `strumenti/menu-disegna.sh` disegna i menu di ADL Script con i loro colori (va lanciato con Git Bash dalla cartella di ADL Script).
- `strumenti/foto-fluidd.mjs` e `strumenti/foto-fluidd-macro.mjs` fanno le foto di Fluidd con Playwright, solo aprendo le finestre, senza salvare niente.
- Le foto dello schermo sono quelle di [ADL Screen](https://github.com/AlbertoTrento/ADL-Screen/tree/main/images/screenshots).

## Progetti

- [ADL Script](https://github.com/AlbertoTrento/ADL-Script)
- [ADL Screen](https://github.com/AlbertoTrento/ADL-Screen)
