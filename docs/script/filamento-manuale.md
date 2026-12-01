# Cambio filamento e bobina esterna

## Stampare con la bobina esterna

Con il CFS escluso puoi stampare da una bobina appesa fuori. Servono **Power Macros** (voce 6) e **KAMP** (voce 8).

1. Escludi il CFS: su ADL Screen scegli **Bobina esterna** all'avvio della stampa, oppure usa la modalità di stampa senza CFS.
2. Infila a mano il filamento **fino all'estrusore**.
3. Avvia la stampa: all'inizio `ADAPT_PURGE_MOD` porta il filamento all'ugello con i comandi del firmware CFS (`_CARICA_BOBINA_ESTERNA`) e poi fa lo spurgo.
4. A fine stampa le Power Macros non fanno il taglio e il ritiro del CFS (`BOX_END`) e **riattivano il CFS**.

!!! warning "Attenzione"
    Dopo una stampa con la bobina esterna il CFS torna attivo: controlla la modalità prima della stampa successiva.

`_CARICA_BOBINA_ESTERNA` accetta `TEMP`; se la lanci a mano senza temperatura usa 220 °C, nella stampa usa la temperatura dello slicer.

## Cambio filamento manuale (M600)

**M600 Support** (voce 13) aggiunge il comando `M600`: lo puoi mettere nello slicer a un certo strato, oppure mandarlo a mano.

Quando arriva `M600`:

1. la stampa va in pausa;
2. se c'è **ADL Screen**, si apre il suo pannello di cambio filamento;
3. altrimenti Fluidd o Mainsail mostrano una finestra con i pulsanti.

| Pulsante | Comando | Cosa fa |
|---|---|---|
| UNLOAD FILAMENT | `_UNLOAD_FILAMENT` | Toglie il filamento |
| LOAD FILAMENT | `_LOAD_FILAMENT` | Carica il filamento nuovo |
| PURGE MORE FILAMENT | `_PURGE_MORE` | Spurgo in più |
| RESUME | `FILAMENT_CHANGE_RESUME` | Riprende la stampa |
| CANCEL PRINT | `FILAMENT_CHANGE_CANCEL` | Annulla la stampa |

Dopo aver cambiato bobina: **LOAD FILAMENT**, poi **RESUME**.

Durante l'attesa il tempo massimo di inattività sale a 900 secondi; poi il riscaldamento dell'ugello si può spegnere.

!!! danger "Non usare un semplice `RESUME` con l'ugello nella vaschetta"
    Dopo il caricamento a mano l'ugello può restare nella vaschetta di spurgo. Il `RESUME` di fabbrica può rientrare in diagonale e urtare la spazzola. Usa il pulsante di ripresa del pannello, `FILAMENT_CHANGE_RESUME` o, su ADL Screen, `PS_RESUME_PRINT`.
