# Aggiornare e rimuovere

## Aggiornare lo script

Ci sono due modi.

**All'apertura dello script.** Se c'è una versione nuova, lo script lo dice e chiede se aggiornare. Rispondi `y`, poi riapri lo script.

**Da Fluidd o Mainsail.** In **Impostazioni › Aggiornamenti software** la voce si chiama **ADL-Script**. Dopo l'aggiornamento, apri lo script una volta: alcune correzioni si applicano solo all'apertura.

La versione è in basso a destra nel menu, per esempio `v1.4.1` o `v1.4.1-2` (il numero dopo il trattino conta le modifiche dopo l'ultima versione).

!!! warning "Attenzione"
    L'aggiornamento cancella le modifiche fatte a mano ai file dello script nella cartella `/usr/data/helper-script`. Le tue configurazioni di Klipper non vengono toccate.

### Le configurazioni già installate

Aggiornare lo script non ricopia sempre i file già installati. Power Macros, Bed Coordinates Fix, loghi, tema e pannello CFS si possono **riapplicare** dalla loro voce del menu. Il [changelog](https://github.com/AlbertoTrento/ADL-Script/blob/main/CHANGELOG.md) dice quando serve.

## Rimuovere un modulo

Dal menu **[Remove]** scegli il modulo e conferma. Si toglie solo quel modulo, con i file e i valori che aveva cambiato. I log della diagnostica e i filamenti personalizzati restano.

## Rimuovere tutto lo script

Togli prima i moduli dal menu **[Remove]**, poi cancella la cartella dello script:

```sh
rm -rf /usr/data/helper-script
```
