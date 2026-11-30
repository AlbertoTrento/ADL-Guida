# Guida ADL Script e ADL Screen

Guida completa, con le foto, ad **ADL Script** e **ADL Screen** per la Creality K1C con CFS.

**Leggila qui:** https://albertotrento.github.io/ADL-Guida/

**In PDF:** https://albertotrento.github.io/ADL-Guida/ADL-Guida.pdf

## Come è fatta

- Le pagine sono in `docs/`, scritte in Markdown, con le immagini in `docs/img/`.
- `mkdocs.yml` contiene il menu della guida e il tema.
- A ogni modifica su `main` il workflow `.github/workflows/pubblica.yml` costruisce il sito con MkDocs Material, crea il PDF dalla pagina con tutta la guida e pubblica tutto su GitHub Pages.

Per vederla sul computer:

```sh
pip install -r requirements.txt
mkdocs serve
```

## Le foto

- `strumenti/menu-disegna.sh` disegna i menu di ADL Script con i loro colori (va lanciato con Git Bash dalla cartella di ADL Script).
- `strumenti/foto-fluidd.mjs` e `strumenti/foto-fluidd-macro.mjs` fanno le foto di Fluidd con Playwright, solo aprendo le finestre, senza salvare niente.
- Le foto dello schermo sono quelle di [ADL Screen](https://github.com/AlbertoTrento/ADL-Screen/tree/main/images/screenshots).

## Progetti

- [ADL Script](https://github.com/AlbertoTrento/ADL-Script)
- [ADL Screen](https://github.com/AlbertoTrento/ADL-Screen)
