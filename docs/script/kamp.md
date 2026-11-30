# Mesh e spurgo (KAMP)

**Klipper Adaptive Meshing & Purging** (voce 8) misura il piatto solo dove ci sono i pezzi e fa la linea di spurgo vicino al pezzo. Sulla K1C con CFS lo spurgo parte **dopo** che il CFS ha caricato il filamento.

## Cosa succede all'avvio della stampa

1. `START_PRINT` riceve dallo slicer le temperature (`EXTRUDER_TEMP`, `BED_TEMP`).
2. Home, pulizia dell'ugello con le temperature di stampa, mesh del piatto.
3. Lo slicer chiede il filamento (`T0`, `T1`...): il CFS lo carica.
4. `ADAPT_PURGE_MOD` riporta l'ugello alla temperatura di stampa, aspetta che ci arrivi e fa la linea di spurgo.

## Cosa mettere nello slicer

Senza queste impostazioni **lo spurgo non parte**:

- **Etichettatura degli oggetti** attiva (in OrcaSlicer: *Exclude objects* / *Label objects*).
- Il **G-code iniziale** della stampante deve chiamare `ADAPT_PURGE_MOD` **dopo** il cambio filamento.

Per OrcaSlicer il G-code iniziale giusto è:

```gcode
START_PRINT EXTRUDER_TEMP=[nozzle_temperature_initial_layer] BED_TEMP=[bed_temperature_initial_layer_single]
T[initial_no_support_extruder]
M204 S2000
ADAPT_PURGE_MOD
```

Tutti i dettagli sono nella pagina [OrcaSlicer](../orca.md).

!!! danger "Non mettere `ADAPT_PURGE_MOD` prima del cambio filamento"
    All'inizio il filamento può non essere ancora all'ugello: lo spurgo va fatto dopo che il CFS l'ha caricato.

## Scegliere mesh e spurgo

Dalla console di Fluidd, o dalla lista delle macro:

| Comando | Scelte |
|---|---|
| `KAMP_BED_MESH_SETTINGS` | Mesh **adattiva** (solo l'area dei pezzi), **completa**, oppure **nessuna** nuova mesh |
| `KAMP_PURGE_LINE_SETTINGS` | Spurgo **adattivo** (vicino al pezzo) oppure **classico** (la linea Creality) |

Si apre una finestra con i pulsanti. La scelta resta salvata anche dopo un riavvio (`Helper-Script/variables.cfg`).

!!! note "Nota"
    Spurgo adattivo o classico sceglie **come** si fa lo spurgo, non **se** farlo: in tutti e due i casi lo fa `ADAPT_PURGE_MOD`. Se lo slicer non la chiama, non parte né l'uno né l'altro.

Con la mesh non adattiva si usa il profilo `default`; se non c'è nessuna mesh salvata, la stampante ne fa una completa.

## Temperature durante la pulizia

La pulizia dell'ugello all'inizio usa la temperatura di stampa. Il piatto viene portato almeno a 50 °C, ma se è già più caldo resta com'è, così non aspetta che si raffreddi; mai sopra la temperatura di stampa.

## PrusaSlicer

Durante l'installazione lo script propone anche le macro che servono a PrusaSlicer.
